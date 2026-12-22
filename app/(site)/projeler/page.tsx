import type { Metadata } from 'next'
import { ProjectFilter } from '@/components/projects/ProjectFilter'
import { PreviewFollow } from '@/components/projects/PreviewFollow'
import { FeaturedRow, ProjectRow } from '@/components/projects/ProjectRow'
import { FILTER_PARAM, LIST_ID, SEARCH_PARAM, projectSearchText } from '@/components/projects/project-text'
import { PageTransition } from '@/components/site/PageTransition'
import { Container } from '@/components/ui/Container'
import { SketchUnderline } from '@/components/ui/Sketch'
import { projects } from '@/lib/content/projects'
import { PROJECT_GROUPS } from '@/lib/content/types'
import { getOrderedProjects } from '@/lib/project-order'
import { ALTERNATES_BASE, OPEN_GRAPH_BASE, breadcrumbJsonLd, collectionJsonLd, jsonLdHtml } from '@/lib/seo'
import './projects.css'

export const metadata: Metadata = {
  title: 'Projeler',
  description:
    'Açılış Zili, Sek-Sek, DigyNotes ve Nimbstia dahil geliştirdiğim uygulamalar ve oyunlar. Projelerin görselleri, teknik ayrıntıları ve ilgili yazılar.',
  alternates: { ...ALTERNATES_BASE, canonical: '/projeler' },
  openGraph: {
    ...OPEN_GRAPH_BASE,
    title: 'Projeler · Ahmet Akyapı',
    description: 'Geliştirdiğim web uygulamaları, oyunlar ve araçlar. Ekran görüntüleri, kaynak kodları ve tasarım kararları.',
    url: '/projeler',
  },
}

/*
 * Proje dizini: EDİTORYAL LİSTE, kart ızgarası değil.
 *
 * On üç eş ağırlıklı kart (görsel + ad + kategori + açıklama + üç etiket)
 * göz için on üç ayrı karar demekti ve hangisinin önemli olduğu
 * okunmuyordu. Şimdi iki kademe var:
 *   - öne çıkan üç proje: dev ad, tek cümle, yanında görünür ekran görüntüsü;
 *   - geri kalanlar: tek satırlık ad + kategori. Masaüstünde görsel, satırın
 *     üstünde durulunca imleci izleyen bir önizleme olarak belirir;
 *     telefonda satırın başında küçük görsel olarak hep görünür.
 */
export default function ProjectsPage() {
  const ordered = getOrderedProjects(projects)
  return (
    <PageTransition>
      <div className="scroll-progress" aria-hidden="true" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={jsonLdHtml([
          breadcrumbJsonLd([
            { name: 'Ana Sayfa', path: '/' },
            { name: 'Projeler', path: '/projeler' },
          ]),
          collectionJsonLd({
            name: 'Projeler',
            path: '/projeler',
            items: ordered.map((p) => ({ name: p.title, url: `/projeler/${p.slug}` })),
          }),
        ])}
      />

      <Container as="section" size="wide" className="page-top pb-4 pt-10 sm:pb-8 sm:pt-16" aria-labelledby="projeler-baslik">
        <header className="projects-heading">
          <h1 id="projeler-baslik" className="page-title">
            <span className="sketch-host">
              <span className="display-ink">Projeler</span>
              <SketchUnderline />
            </span>
          </h1>
          <p className="page-lead">
            Burada geliştirdiğim uygulamaları ve oyunları bir araya getirdim. Her projenin sayfasında nasıl çalıştığını ve hangi teknolojileri kullandığımı anlatıyorum.
          </p>
        </header>

        <ProjectFilter
          rows={ordered.map((project, i) => ({
            slug: project.slug,
            group: project.group,
            featured: project.featured,
            tint: project.tint ?? project.accent,
            text: projectSearchText(project),
            content: project.featured ? <FeaturedRow project={project} priority={i === 0} /> : <ProjectRow project={project} />,
          }))}
        />
        <script dangerouslySetInnerHTML={{ __html: FILTER_SCRIPT }} />
        <PreviewFollow targetId={LIST_ID} />
      </Container>
    </PageTransition>
  )
}

/**
 * Doğrudan paylaşılan bağlantıda satırları hidrasyondan önce süz. Filtreyi
 * beklemek, öne çıkanlar kaybolunca listeyi yukarı sıçratıyordu. Adresten
 * alınan değerleri yalnız karşılaştırmada kullan, HTML veya seçiciye yazma.
 */
const FILTER_SCRIPT = `(function(){try{
  var params=new URLSearchParams(location.search),list=document.getElementById("${LIST_ID}");
  function fold(text){return (text||"").toLocaleLowerCase("tr-TR").normalize("NFKD").replace(/ı/g,"i").replace(/[\\u0300-\\u036f]/g,"")}
  var group=fold(params.get("${FILTER_PARAM}")).trim(),tokens=fold(params.get("${SEARCH_PARAM}")).replace(/[.-]/g,"").split(/\\s+/).filter(Boolean);
  if(!${JSON.stringify(PROJECT_GROUPS)}.includes(group))group="";
  if((params.get("${SEARCH_PARAM}")||"").trim())list.setAttribute("data-searching","");
  if(!group&&!tokens.length)return;
  list.querySelectorAll("[data-search]").forEach(function(row){
    row.hidden=!!(group&&group!==row.dataset.group)||!tokens.every(function(word){return row.dataset.search.includes(word)});
  });
  list.querySelector(".prest-count").textContent=list.querySelectorAll(".prow:not([hidden])").length;
}catch(e){}})()`
