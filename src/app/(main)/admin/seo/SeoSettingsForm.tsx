'use client'

import { useActionState } from 'react'
import { AlertCircle, CheckCircle } from 'lucide-react'
import Button from '@/components/ui/Button'
import { upsertSeoSetting } from '@/lib/actions/admin'
import type { SeoMeta, SeoPageKey } from '@/lib/seo'

interface Props {
  pageKey: SeoPageKey
  label: string
  path: string
  current: SeoMeta
}

export default function SeoSettingsForm({ pageKey, label, path, current }: Props) {
  const [state, action, pending] = useActionState(upsertSeoSetting, null)

  const inputCls = 'w-full rounded-xl border border-zinc-300 px-3.5 py-2.5 text-sm text-zinc-900 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20'
  const labelCls = 'block mb-1.5 text-xs font-semibold text-zinc-500'

  return (
    <form action={action} className="rounded-2xl border border-zinc-200 bg-white p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className="font-bold text-zinc-900">{label}</p>
          <p className="text-xs text-zinc-400">{path}</p>
        </div>
      </div>

      <input type="hidden" name="page_key" value={pageKey} />
      <input type="hidden" name="path" value={path} />

      {state?.error && (
        <div className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 p-2.5 text-xs text-red-700">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" />
          {state.error}
        </div>
      )}
      {state?.success && (
        <div className="flex items-center gap-2 rounded-xl bg-emerald-50 border border-emerald-200 p-2.5 text-xs text-emerald-700">
          <CheckCircle className="h-3.5 w-3.5 shrink-0" />
          {state.success}
        </div>
      )}

      <div>
        <label className={labelCls}>메타 타이틀</label>
        <input type="text" name="meta_title" defaultValue={current.title} className={inputCls} />
      </div>
      <div>
        <label className={labelCls}>메타 디스크립션</label>
        <textarea name="meta_description" rows={2} defaultValue={current.description ?? ''} className={`${inputCls} resize-none`} />
      </div>
      <div>
        <label className={labelCls}>메타 키워드 <span className="font-normal text-zinc-400">(쉼표로 구분)</span></label>
        <input type="text" name="meta_keywords" defaultValue={(current.keywords ?? []).join(', ')} className={inputCls} />
      </div>

      <Button type="submit" loading={pending} className="w-full">
        저장
      </Button>
    </form>
  )
}
