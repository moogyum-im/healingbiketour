import { SEO_DEFAULTS, getAllSeoSettings, type SeoPageKey } from '@/lib/seo'
import SeoSettingsPanel from './SeoSettingsPanel'

export const metadata = { title: 'SEO 설정 | 관리자' }

export default async function SeoAdminPage() {
  const settings = await getAllSeoSettings()
  const pages = (Object.keys(SEO_DEFAULTS) as SeoPageKey[]).map((pageKey) => ({
    pageKey,
    label: SEO_DEFAULTS[pageKey].label,
    path: SEO_DEFAULTS[pageKey].path,
    current: settings[pageKey],
  }))

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-black text-zinc-900">SEO 설정</h1>
        <p className="text-sm text-zinc-500 mt-1">
          왼쪽에서 페이지를 선택해 메타 타이틀·디스크립션·키워드를 수정하세요. 비워두면 기본값이 사용되고, 저장하면 배포 없이 바로 반영됩니다.
        </p>
      </div>

      <SeoSettingsPanel pages={pages} />
    </div>
  )
}
