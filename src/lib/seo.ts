import { createClient } from '@/lib/supabase/server'

export type SeoPageKey =
  | 'home'
  | 'rental'
  | 'bikes'
  | 'about'
  | 'notice'
  | 'policy_privacy'
  | 'policy_terms'
  | 'policy_refund'
  | 'tours_list'

interface SeoDefault {
  label: string
  path: string
  title: string
  description?: string
  keywords?: string[]
}

// 관리자가 아직 값을 입력하지 않았을 때 쓰일 기본값. 각 페이지 코드에 있던 기존 하드코딩 값과 동일.
export const SEO_DEFAULTS: Record<SeoPageKey, SeoDefault> = {
  home: {
    label: '홈',
    path: '/',
    title: '힐링바이크투어 | 한강 자전거 투어',
    description: '전문가가 설계한 한강 자전거 투어. 로드 자전거, MTB, 전기자전거 중 선택하세요.',
    keywords: ['힐링바이크투어', '한강 자전거 투어', 'bike tour', 'han river cycling', 'MTB', 'e-bike', '한강라이딩'],
  },
  rental: {
    label: '렌탈(대여)',
    path: '/rental',
    title: '자전거 렌탈(대여) | 힐링바이크투어',
    description: '로드·MTB·미니로드 고급 자전거를 합리적인 가격에 렌탈(대여)하세요. 헬멧·자물쇠·펌프 무상 제공.',
  },
  bikes: {
    label: '자전거 라인업',
    path: '/bikes',
    title: '자전거렌탈(대여)예약하기',
    description: '힐링바이크투어의 프리미엄 자전거 라인업을 소개합니다.',
  },
  about: {
    label: '회사 소개',
    path: '/about',
    title: '회사 소개 | 힐링바이크투어',
  },
  notice: {
    label: '공지사항',
    path: '/notice',
    title: '공지사항 | 힐링바이크투어',
  },
  policy_privacy: {
    label: '개인정보 처리방침',
    path: '/policy/privacy',
    title: '개인정보 처리방침',
  },
  policy_terms: {
    label: '이용약관',
    path: '/policy/terms',
    title: '이용약관',
  },
  policy_refund: {
    label: '취소 및 환불 정책',
    path: '/policy/refund',
    title: '취소 및 환불 정책 | 힐링바이크투어',
  },
  tours_list: {
    label: '투어 목록',
    path: '/tours',
    title: '전체 투어',
    description: '서울 및 전국의 다양한 자전거 투어를 만나보세요.',
  },
}

export interface SeoMeta {
  title: string
  description?: string
  keywords?: string[]
}

export async function getSeoSettings(pageKey: SeoPageKey): Promise<SeoMeta> {
  const fallback = SEO_DEFAULTS[pageKey]
  try {
    const supabase = await createClient()
    const { data } = await supabase
      .from('site_seo_settings')
      .select('meta_title, meta_description, meta_keywords')
      .eq('page_key', pageKey)
      .maybeSingle()

    return {
      title: data?.meta_title || fallback.title,
      description: data?.meta_description || fallback.description,
      keywords: data?.meta_keywords?.length ? data.meta_keywords : fallback.keywords,
    }
  } catch {
    return { title: fallback.title, description: fallback.description, keywords: fallback.keywords }
  }
}

export async function getAllSeoSettings(): Promise<Record<SeoPageKey, SeoMeta>> {
  const supabase = await createClient()
  const { data } = await supabase
    .from('site_seo_settings')
    .select('page_key, meta_title, meta_description, meta_keywords')

  const byKey = new Map((data ?? []).map((row) => [row.page_key as SeoPageKey, row]))

  const result = {} as Record<SeoPageKey, SeoMeta>
  for (const key of Object.keys(SEO_DEFAULTS) as SeoPageKey[]) {
    const row = byKey.get(key)
    const fallback = SEO_DEFAULTS[key]
    result[key] = {
      title: row?.meta_title || fallback.title,
      description: row?.meta_description || fallback.description,
      keywords: row?.meta_keywords?.length ? row.meta_keywords : fallback.keywords,
    }
  }
  return result
}
