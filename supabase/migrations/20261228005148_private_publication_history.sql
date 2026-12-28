-- Keep complete working/publication revisions in the private studio schema. Only
-- the visitor-facing fields of enabled contact entries and slides reach the API.
alter table dc_studio.drafts
  add column published_body jsonb,
  add column original_body jsonb;
alter table dc_studio.history add column previous_draft jsonb;

create function dc_studio.visitor_content(k text, document jsonb) returns jsonb
language plpgsql immutable security invoker set search_path = '' as $$
declare
  groups text[];
  section text;
  allowed text[];
  entries jsonb;
  result jsonb := '{}'::jsonb;
begin
  if document is null or k not in ('settings', 'home-images') then return document; end if;
  groups := case when k = 'home-images' then array['slides'] else array['addresses','phones','emails','socials'] end;
  foreach section in array groups loop
    allowed := case section
      when 'addresses' then array['id','visible','label','street','unit','city','region','postalCode','country']
      when 'slides' then array['id','visible','src','title','alt','heading','body','focalX','focalY']
      else array['id','visible','label','value'] end;
    select coalesce(jsonb_agg((
      select jsonb_object_agg(f.key, f.value) from jsonb_each(item) f where f.key = any(allowed)
    ) order by ord), '[]'::jsonb) into entries
    from jsonb_array_elements(case when jsonb_typeof(document->section) = 'array'
      then document->section else '[]'::jsonb end) with ordinality as content(item, ord)
    where jsonb_typeof(item) = 'object' and item->'visible' = 'true'::jsonb;
    result := result || jsonb_build_object(section, entries);
  end loop;
  return result;
end $$;
revoke all on function dc_studio.visitor_content(text,jsonb) from public, anon, authenticated;

-- Existing published documents are still unsanitized here, so copy them first.
update dc_studio.drafts d set published_body = p.data
from public.dc_published p where (d.kind,d.slug) = (p.kind,p.slug);
update public.dc_published set data = dc_studio.visitor_content(kind,data)
where kind in ('settings','home-images') and data is not null;

create function dc_studio.save(k text, s text, body jsonb, expected integer, intent text, baseline jsonb)
returns integer language plpgsql security definer set search_path = '' as $$
declare
  r text;
  draft dc_studio.drafts;
  publication public.dc_published;
  prior jsonb;
  target jsonb;
  working jsonb;
  full_publication jsonb;
  original jsonb;
  next_version integer;
  retain_override boolean := true;
begin
  perform 1 from dc_studio.members where user_id = auth.uid() for share;
  r := dc_studio.member_role();
  if r is null or (r = 'user' and (intent <> 'draft' or k not in ('blog','event'))) then
    raise exception 'Access denied' using errcode = '42501';
  end if;
  if k is null or k not in ('blog','event','settings','home-images') or intent is null
    or intent not in ('draft','publish','unpublish','restore') or expected is null or expected < 0
    or s is null or s = 'new' or s !~ '^[a-z0-9][a-z0-9-]{0,199}$'
    or (k in ('settings','home-images') and s <> 'site') then raise exception 'Invalid content request'; end if;
  if body is null or jsonb_typeof(body) <> 'object' or octet_length(body::text) > 1500000
    or (baseline is not null and (jsonb_typeof(baseline) <> 'object' or octet_length(baseline::text) > 1500000)) then
    raise exception 'Invalid content';
  end if;

  perform pg_advisory_xact_lock(hashtextextended(k || '/' || s, 0));
  select * into draft from dc_studio.drafts d where d.kind = k and d.slug = s;
  if coalesce(draft.version, 0) <> expected then
    raise exception 'Someone saved a newer revision. Reload before saving.' using errcode = '40001';
  end if;
  next_version := expected + 1;
  select * into publication from public.dc_published p where p.kind = k and p.slug = s;
  full_publication := draft.published_body;
  -- Only publishers may establish what predates a first published override.
  original := coalesce(draft.original_body, case when r <> 'user' then baseline end);
  if publication.slug is not null then
    prior := jsonb_build_object('data', full_publication, 'working', draft.data);
  elsif original is not null then
    prior := jsonb_build_object('source', true, 'data', original, 'working', draft.data);
  end if;

  case intent
    when 'draft' then working := body;
    when 'publish' then working := body; full_publication := body;
    when 'unpublish' then
      if (publication.slug is null and original is null)
        or (publication.slug is not null and publication.data is null) then
        raise exception 'This entry is already unpublished';
      end if;
      working := coalesce(draft.data, full_publication, original, body);
      full_publication := null;
    when 'restore' then
      select h.prior_snapshot into target from dc_studio.history h
      where h.kind = k and h.slug = s and h.action <> 'draft' order by h.version desc limit 1;
      if not found then raise exception 'There is no earlier publication to restore'; end if;
      -- Without an override the public reader uses its original source. For a new
      -- item there is no such source, so restore simply returns it to draft.
      retain_override := target is not null and (target->'source') is distinct from 'true'::jsonb;
      full_publication := nullif(target->'data', 'null'::jsonb);
      working := coalesce(full_publication, nullif(target->'working','null'::jsonb), draft.data, body);
      if not retain_override then full_publication := null; end if;
  end case;

  if intent <> 'draft' then
    if retain_override then
      insert into public.dc_published(kind,slug,data,version,published_at)
      values(k,s,dc_studio.visitor_content(k,full_publication),next_version,now())
      on conflict (kind,slug) do update set data = excluded.data, version = excluded.version, published_at = excluded.published_at;
    else
      delete from public.dc_published where kind = k and slug = s;
    end if;
  end if;
  insert into dc_studio.drafts(kind,slug,data,version,updated_at,published_body,original_body)
  values(k,s,working,next_version,now(),full_publication,original)
  on conflict (kind,slug) do update set data = excluded.data, version = excluded.version,
    updated_at = excluded.updated_at, published_body = excluded.published_body, original_body = excluded.original_body;
  insert into dc_studio.history(kind,slug,version,actor,action,prior_snapshot,previous_draft)
  values(k,s,next_version,auth.uid(),intent,case when intent <> 'draft' then prior end,draft.data);
  return next_version;
end $$;
-- Keep earlier callers on the same permission and privacy checks.
create or replace function dc_studio.save(k text, s text, body jsonb, expected integer, intent text)
returns integer language sql security invoker set search_path = '' as $$
  select dc_studio.save(k,s,body,expected,intent,null)
$$;
create function public.dc_save(k text, s text, body jsonb, expected integer, intent text, baseline jsonb)
returns integer language sql security invoker set search_path = '' as $$
  select dc_studio.save(k,s,body,expected,intent,baseline)
$$;
revoke all on function dc_studio.save(text,text,jsonb,integer,text,jsonb), public.dc_save(text,text,jsonb,integer,text,jsonb)
from public, anon, authenticated;
grant execute on function dc_studio.save(text,text,jsonb,integer,text,jsonb), public.dc_save(text,text,jsonb,integer,text,jsonb)
to authenticated;

create or replace function dc_studio.read_drafts(k text, s text)
returns table(slug text,data jsonb,version integer,published_at timestamptz)
language plpgsql stable security definer set search_path = '' as $$
declare r text := dc_studio.member_role();
begin
  if r is null or (k in ('settings','home-images') and r = 'user') then
    raise exception 'Access denied' using errcode = '42501';
  end if;
  return query select d.slug,d.data,d.version,
    case when p.data is not null then p.published_at
      when p.slug is null and d.original_body is not null then d.updated_at end
    from dc_studio.drafts d left join public.dc_published p using (kind,slug)
    where d.kind = k and (s is null or d.slug = s) order by d.updated_at desc;
end $$;
notify pgrst,'reload schema';
