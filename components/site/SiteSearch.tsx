import type { PaletteLink } from '@/components/site/CommandPalette'
import { CommandPaletteLauncher } from '@/components/site/CommandPaletteLauncher'
import { postsByDate } from '@/components/blog/posts'
import { projectKeywords } from '@/components/projects/project-text'
import { projects } from '@/lib/content/projects'
import { getOrderedProjects } from '@/lib/project-order'
import { formatPostDate } from '@/lib/reading-time'

// Aramaya yalnızca başlıkları, adresleri ve kısa künyeleri gönder.
const paletteProjects: PaletteLink[] = getOrderedProjects(projects).map((project) => ({
  title: project.title,
  href: `/projeler/${project.slug}`,
  meta: project.category,
  keywords: projectKeywords(project),
}))

const palettePosts: PaletteLink[] = postsByDate.map((post) => ({
  title: post.title,
  href: `/blog/${post.slug}`,
  meta: `${formatPostDate(post.date)} · ${post.tag}`,
}))

export function SiteSearch() {
  return <CommandPaletteLauncher projects={paletteProjects} posts={palettePosts} />
}
