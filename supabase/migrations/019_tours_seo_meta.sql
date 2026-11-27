-- 투어별 SEO 메타 타이틀/디스크립션/키워드 (관리자 입력, 없으면 title/short_description로 폴백)
alter table public.tours
  add column if not exists meta_title       text,
  add column if not exists meta_description text,
  add column if not exists meta_keywords    text[] default '{}';
