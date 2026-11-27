-- 고정 페이지(홈/렌탈/소개/공지사항/정책 등)별 SEO 메타 설정.
-- page_key 1개당 1 row. 값이 없으면 각 페이지 코드의 기본값으로 폴백.
create table if not exists public.site_seo_settings (
  page_key         text primary key,
  meta_title       text,
  meta_description text,
  meta_keywords    text[] default '{}',
  updated_at       timestamptz default now()
);
alter table public.site_seo_settings enable row level security;

create policy "누구나 SEO 설정 조회" on public.site_seo_settings for select using (true);
create policy "관리자 SEO 설정 관리" on public.site_seo_settings for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);
