'use client'

import { useState } from 'react'
import { ChevronRight } from 'lucide-react'
import SeoSettingsForm from './SeoSettingsForm'
import type { SeoMeta, SeoPageKey } from '@/lib/seo'

interface PageEntry {
  pageKey: SeoPageKey
  label: string
  path: string
  current: SeoMeta
}

export default function SeoSettingsPanel({ pages }: { pages: PageEntry[] }) {
  const [selectedKey, setSelectedKey] = useState<SeoPageKey>(pages[0].pageKey)
  const selected = pages.find((p) => p.pageKey === selectedKey)!

  return (
    <div className="flex flex-col lg:flex-row gap-5 items-start">
      <nav className="w-full lg:w-60 shrink-0 rounded-2xl border border-zinc-200 bg-white p-2 space-y-0.5">
        {pages.map((p) => (
          <button
            key={p.pageKey}
            type="button"
            onClick={() => setSelectedKey(p.pageKey)}
            className={`group flex w-full items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left transition-colors ${
              selectedKey === p.pageKey
                ? 'bg-emerald-50 text-emerald-700'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <span>
              <span className="block text-sm font-semibold">{p.label}</span>
              <span className="block text-[11px] text-zinc-400">{p.path}</span>
            </span>
            <ChevronRight
              className={`h-3.5 w-3.5 shrink-0 transition-opacity ${
                selectedKey === p.pageKey ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
              }`}
            />
          </button>
        ))}
      </nav>

      <div className="flex-1 min-w-0 w-full">
        <SeoSettingsForm
          key={selected.pageKey}
          pageKey={selected.pageKey}
          label={selected.label}
          path={selected.path}
          current={selected.current}
        />
      </div>
    </div>
  )
}
