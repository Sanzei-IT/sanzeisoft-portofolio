import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { Content } from "v0-cms/react"
import { cms } from "@/lib/cms"

export const dynamicParams = false

export async function generateStaticParams() {
  const projects = await cms.getEntries("projects")
  return projects.filter((project) => project.data.status === "published").map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await cms.getEntry("projects", slug)
  if (!project || project.data.status !== "published") return { title: "Project not found — Sanzéi Soft" }
  return { title: `${project.data.title} — Sanzéi Soft`, description: project.data.description }
}

export default async function ProjectDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = await cms.getEntry("projects", slug)
  if (!project || project.data.status !== "published") notFound()

  return <main className="project-detail-page">
    <header className="site-header archive-header"><Link className="brand-mark" href="/" aria-label="Sanzéi Soft home"><span className="brand-glyph">S<span>.</span></span><span className="brand-name">SANZÉI<br />SOFT</span></Link><nav className="desktop-nav" aria-label="Main navigation"><Link href="/projects">Work</Link><Link href="/#studio">Studio</Link><Link href="/#services">Services</Link></nav><Link className="header-contact" href="/#contact">Start a conversation <ArrowUpRight size={15} /></Link></header>
    <section className="detail-intro section-wrap">
      <div className="section-kicker"><span>PROJECT / {project.data.category.toUpperCase()}</span><span>SELECTED DIGITAL WORK</span></div>
      <h1>{project.data.title}</h1>
      <p>{project.data.description}</p>
      <div className="detail-actions"><Link className="text-link" href="/projects"><ArrowLeft size={15} /> Back to archive</Link>{project.data.link && <a className="button button-primary" href={project.data.link} target="_blank" rel="noreferrer">Project link <ArrowUpRight size={15} /></a>}</div>
      <figure className="detail-image"><img src={project.data.image || "/placeholder.svg?height=780&width=1200"} alt={`${project.data.title} website preview`} /><figcaption>Project preview · Sanzéi Soft portfolio archive</figcaption></figure>
      <div className="detail-body-grid"><span className="section-kicker">PROJECT NOTES</span><div className="detail-body"><Content markdown={project.body} />{project.data.tags.length > 0 && <div className="archive-tags">{project.data.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>}</div></div>
    </section>
    <footer className="site-footer archive-footer"><Link className="footer-brand" href="/">SANZÉI SOFT<span>© 2026</span></Link><p>Just enjoy the process.</p><Link href="/#contact">Say hello ↗</Link></footer>
  </main>
}
