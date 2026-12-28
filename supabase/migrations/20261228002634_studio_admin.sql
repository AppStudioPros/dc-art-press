create schema dc_studio;
revoke all on schema dc_studio from public, anon, authenticated;
grant usage on schema dc_studio to authenticated;
alter default privileges in schema dc_studio revoke execute on functions from public;

create table dc_studio.members (
  email text primary key check (email = lower(trim(email))),
  user_id uuid unique references auth.users(id) on delete set null,
  role text not null check (role in ('super_admin','admin','user')),
  enabled boolean not null default true,
  updated_at timestamptz not null default now()
);
create table dc_studio.drafts (
  kind text not null check (kind in ('blog','event','settings','home-images')),
  slug text not null,
  data jsonb not null,
  version integer not null,
  updated_at timestamptz not null default now(),
  primary key (kind,slug)
);
create table dc_studio.history (
  kind text not null, slug text not null, version integer not null,
  actor uuid not null, action text not null, saved_at timestamptz not null default now(),
  prior_snapshot jsonb, primary key (kind,slug,version)
);
create table dc_studio.access_history (
  actor uuid not null, email text not null, action text not null,
  saved_at timestamptz not null default now()
);
create table public.dc_published (
  kind text not null, slug text not null, data jsonb, version integer not null,
  published_at timestamptz not null default now(), primary key (kind,slug)
);
alter table dc_studio.members enable row level security;
alter table dc_studio.drafts enable row level security;
alter table dc_studio.history enable row level security;
alter table dc_studio.access_history enable row level security;
alter table public.dc_published enable row level security;
revoke all on public.dc_published from public, anon, authenticated;
grant select on public.dc_published to anon, authenticated;
create policy read_published on public.dc_published for select to anon,authenticated using (true);

-- An approved email must belong to a confirmed Auth identity. Bind it on first sign-in.
insert into dc_studio.members(email,role) values ('kelsi@webdesignpros365.com','super_admin');
create function dc_studio.member_role() returns text
language sql stable security definer set search_path='' as $$
 select m.role from dc_studio.members m join auth.users u on u.id=(select auth.uid())
 where lower(u.email)=m.email and u.email_confirmed_at is not null and m.enabled and m.user_id=u.id
$$;
create function dc_studio.claim() returns jsonb
language plpgsql security definer set search_path='' as $$
declare m dc_studio.members;
begin
 update dc_studio.members p set user_id=u.id
 from auth.users u where u.id=auth.uid() and u.email_confirmed_at is not null
 and p.email=lower(u.email) and p.enabled and p.user_id is null;
 select p.* into m from dc_studio.members p where p.user_id=auth.uid() and dc_studio.member_role() is not null;
 if not found then return null; end if;
 return jsonb_build_object('email',m.email,'role',m.role,'id',m.user_id);
end $$;
create function dc_studio.read_drafts(k text, s text) returns table(slug text,data jsonb,version integer,published_at timestamptz)
language plpgsql stable security definer set search_path='' as $$
declare r text:=dc_studio.member_role();
begin
 if r is null or (k in ('settings','home-images') and r='user') then raise exception 'Access denied' using errcode='42501'; end if;
 return query select d.slug,d.data,d.version,case when p.data is not null then p.published_at end
 from dc_studio.drafts d left join public.dc_published p using(kind,slug)
 where d.kind=k and (s is null or d.slug=s) order by d.updated_at desc;
end $$;
create function dc_studio.save(k text,s text,body jsonb,expected integer,intent text) returns integer
language plpgsql security definer set search_path='' as $$
declare r text; cur integer; next_version integer; snap jsonb; previous jsonb; restored jsonb; working jsonb;
begin
 -- Serialize role changes with writes, including writes from a previously opened tab.
 perform 1 from dc_studio.members where user_id=auth.uid() for share;
 r:=dc_studio.member_role();
 if r is null or (r='user' and (intent<>'draft' or k not in ('blog','event'))) then raise exception 'Access denied' using errcode='42501'; end if;
 if k is null or k not in ('blog','event','settings','home-images') or intent is null or intent not in ('draft','publish','unpublish','restore')
 or expected is null or expected<0 or s is null or s !~ '^[a-z0-9][a-z0-9-]{0,199}$'
 or (k in ('settings','home-images') and s<>'site') then raise exception 'Invalid content request'; end if;
 if body is null or jsonb_typeof(body)<>'object' or octet_length(body::text)>1500000 then raise exception 'Invalid content'; end if;
 perform pg_advisory_xact_lock(hashtextextended(k||'/'||s,0));
 select d.version,d.data into cur,working from dc_studio.drafts d where d.kind=k and d.slug=s;
 if coalesce(cur,0)<>expected then raise exception 'Someone saved a newer revision. Reload before saving.' using errcode='40001'; end if;
 next_version:=expected+1;
 select to_jsonb(p) into snap from public.dc_published p where p.kind=k and p.slug=s;
 if intent='restore' then
   select h.prior_snapshot into previous from dc_studio.history h where h.kind=k and h.slug=s and h.action<>'draft' order by h.version desc limit 1;
   if not found then raise exception 'There is no earlier publication to restore'; end if;
   if previous is null then delete from public.dc_published where kind=k and slug=s;
   else
     restored:=nullif(previous->'data','null'::jsonb);
     insert into public.dc_published values(k,s,restored,next_version,now())
     on conflict(kind,slug) do update set data=excluded.data,version=excluded.version,published_at=now();
   end if;
   working:=coalesce(restored,working,body);
 elsif intent in ('publish','unpublish') then
   insert into public.dc_published values(k,s,case when intent='publish' then body end,next_version,now())
   on conflict(kind,slug) do update set data=excluded.data,version=excluded.version,published_at=now();
   working:=case when intent='unpublish' then coalesce(working,body) else body end;
 else working:=body;
 end if;
 insert into dc_studio.drafts values(k,s,working,next_version,now())
 on conflict(kind,slug) do update set data=excluded.data,version=excluded.version,updated_at=now();
 insert into dc_studio.history(kind,slug,version,actor,action,prior_snapshot)
 values(k,s,next_version,auth.uid(),intent,case when intent<>'draft' then snap end);
 return next_version;
end $$;

create function dc_studio.people() returns table(email text,role text,enabled boolean,joined boolean)
language plpgsql stable security definer set search_path='' as $$
declare r text:=dc_studio.member_role();
begin
 if r is null or r='user' then raise exception 'Access denied' using errcode='42501'; end if;
 return query select m.email,m.role,m.enabled,m.user_id is not null from dc_studio.members m
 where r='super_admin' or m.role<>'super_admin' order by m.email;
end $$;
create function dc_studio.manage(person text,new_role text,active boolean) returns void
language plpgsql security definer set search_path='' as $$
declare r text; current_role_name text; target text:=lower(trim(person));
begin
 perform pg_advisory_xact_lock(hashtextextended('dc-studio-members',0));
 r:=dc_studio.member_role();
 if r is null or r='user' or new_role is null or new_role not in ('admin','user') or active is null then raise exception 'Access denied' using errcode='42501'; end if;
 if target is null or length(target)>254 or target !~ '^[^@[:space:]<>(),;]+@[^@[:space:]<>(),;]+\.[^@[:space:]<>(),;]+$' then raise exception 'Enter a valid email address'; end if;
 select role into current_role_name from dc_studio.members where email=target for update;
 if current_role_name='super_admin' or (r='admin' and (new_role<>'user' or coalesce(current_role_name,'user')<>'user'))
 or exists(select 1 from dc_studio.members where email=target and user_id=auth.uid()) then raise exception 'Access denied' using errcode='42501'; end if;
 insert into dc_studio.members(email,role,enabled) values(target,new_role,active)
 on conflict(email) do update set role=excluded.role,enabled=excluded.enabled,updated_at=now();
 insert into dc_studio.access_history values(auth.uid(),target,case when active then new_role else 'disabled' end,now());
end $$;
create function public.dc_me() returns jsonb language sql security invoker set search_path='' as $$select dc_studio.claim()$$;
create function public.dc_drafts(k text,s text default null) returns table(slug text,data jsonb,version integer,published_at timestamptz)
language sql security invoker set search_path='' as $$select * from dc_studio.read_drafts(k,s)$$;
create function public.dc_save(k text,s text,body jsonb,expected integer,intent text) returns integer
language sql security invoker set search_path='' as $$select dc_studio.save(k,s,body,expected,intent)$$;
create function public.dc_people() returns table(email text,role text,enabled boolean,joined boolean)
language sql security invoker set search_path='' as $$select * from dc_studio.people()$$;
create function public.dc_manage(person text,new_role text,active boolean) returns void
language sql security invoker set search_path='' as $$select dc_studio.manage(person,new_role,active)$$;
revoke all on all functions in schema dc_studio from public,anon,authenticated;
grant execute on all functions in schema dc_studio to authenticated;
revoke all on function public.dc_me(),public.dc_drafts(text,text),public.dc_save(text,text,jsonb,integer,text),public.dc_people(),public.dc_manage(text,text,boolean) from public,anon,authenticated;
grant execute on function public.dc_me(),public.dc_drafts(text,text),public.dc_save(text,text,jsonb,integer,text),public.dc_people(),public.dc_manage(text,text,boolean) to authenticated;

insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values('dc-studio-media','dc-studio-media',false,5242880,array['image/webp']);
create policy dc_upload on storage.objects for insert to authenticated with check
 (bucket_id='dc-studio-media' and dc_studio.member_role() is not null and name ~ '^[0-9a-f-]{36}\.webp$');
create policy dc_staff_media on storage.objects for select to authenticated using
 (bucket_id='dc-studio-media' and dc_studio.member_role() is not null);
create policy dc_published_media on storage.objects for select to anon,authenticated using
 (bucket_id='dc-studio-media' and exists (
 select 1 from public.dc_published p where position(to_jsonb('/api/media/'||storage.objects.name)::text in p.data::text)>0));
notify pgrst,'reload schema';
