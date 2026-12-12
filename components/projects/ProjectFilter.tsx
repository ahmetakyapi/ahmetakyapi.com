'use client'

import { ArrowDown } from 'lucide-react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { useLayoutEffect } from 'react'
import { FILTER_PARAM, GROUP_LABELS, LIST_ID, isProjectGroup } from '@/components/projects/project-text'
import { PROJECT_GROUPS, type ProjectGroup } from '@/lib/content/types'
import { cx } from '@/lib/utils'

/**
 * /projeler süzgeci: adres parametresi (`?kategori=oyun`), `scroll={false}`.
 *
 * Sayfa STATİK kalsın diye süzgeç sunucuda değil burada: `searchParams`
 * okuyan bir sayfa her istekte yeniden çizilir. Satırların tamamı HTML'de;
 * bu ada yalnız listeye `data-filter` yazıyor ve gizleme CSS'te
 * (projects.css). Doğrudan açılan süzülmüş adreste ilk değeri sayfadaki
 * küçük betik yazar (page.tsx → FILTER_SCRIPT). JavaScript yoksa bütün
 * projeler görünür, hiçbir şey kaybolmaz.
 *
 * Bilinmeyen değer ("?kategori=xyz") "Tümü" sayılır.
 */
type Counts = Record<ProjectGroup | 'all', number>
type FilterProps = { counts: Counts; jump: boolean }

export function ProjectFilter({ counts, jump }: FilterProps) {
  const raw = useSearchParams().get(FILTER_PARAM)
  const active = isProjectGroup(raw) ? raw : null

  /* Boyamadan önce: geri gelinen süzülmüş adreste liste bir kare bile
     tamamıyla görünmesin. `data-live`: satırların solarak belirmesi
     (projects.css) yalnız bundan sonra, ilk çizimde değil. */
  useLayoutEffect(() => {
    const list = document.getElementById(LIST_ID)
    list?.setAttribute('data-filter', active ?? 'all')
    list?.setAttribute('data-live', '')
  }, [active])

  return (
    <>
      <FilterTabs active={active} counts={counts} jump={jump} />
      <p className="sr-only" aria-live="polite">
        {active ? `${GROUP_LABELS[active]}: ${counts[active]} Proje` : `Tümü: ${counts.all} Proje`}
      </p>
    </>
  )
}

/** Sunucu çiziminde (Suspense yedeği) ve istemcide aynı sekmeler. */
export function FilterTabs({ active, counts, jump }: FilterProps & { active: ProjectGroup | null }) {
  return (
    <>
      <nav aria-label="Projeleri süz" className="tabs">
        <Tab href="/projeler" active={active === null} label="Tümü" count={counts.all} />
        {PROJECT_GROUPS.map((group) => (
          <Tab
            key={group}
            href={`/projeler?${FILTER_PARAM}=${group}`}
            active={active === group}
            label={GROUP_LABELS[group]}
            count={counts[group]}
          />
        ))}
      </nav>
      {jump && !active ? (
        <a href="#diger-projeler" className="projects-jump">
          Diğer Projeler
          <ArrowDown aria-hidden="true" className="size-4" />
        </a>
      ) : null}
    </>
  )
}

function Tab({ href, active, label, count }: { href: string; active: boolean; label: string; count: number }) {
  return (
    <Link href={href} scroll={false} aria-current={active ? 'page' : undefined} className={cx('tab', active && 'is-active')}>
      {label}
      <span className="tab-count">{count}</span>
    </Link>
  )
}
