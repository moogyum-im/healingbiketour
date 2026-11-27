-- 국내/해외(국가별) 방문자 통계용 국가 코드 (Vercel/Cloudflare IP 지오로케이션 헤더에서 추출)
alter table public.site_visits add column if not exists country text;
