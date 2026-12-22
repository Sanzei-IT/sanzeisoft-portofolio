"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { ArrowDownLeft, ArrowUpRight, Filter } from "lucide-react"

type Project = { slug: string; title: string; description: string; category: string; image: string; tags: string[]; link?: string }

export default function ProjectsArchive({ projects }: { projects: Project[] }) {
  const categories = ["All Projects", "Organizations", "Technology", "E-Commerce", "Fintech", "Creative", "Education", "Business", "Personal Builds", "Experiments"]
  const [activeCategory, setActiveCategory] = useState("All Projects")
  const visibleProjects = useMemo(() => activeCategory === "All Projects" ? projects : projects.filter((project) => project.category === activeCategory), [activeCategory, projects])

  return <main className="archive-page">
    <header className="site-header archive-header"><Link className="brand-mark" href="/" aria-label="Sanzéi Soft home"><span className="brand-glyph">S<span>.</span></span><span className="brand-name">SANZÉI<br />SOFT</span></Link><nav className="desktop-nav" aria-label="Main navigation"><Link href="/#work">Work</Link><Link href="/#studio">Studio</Link><Link href="/#services">Services</Link></nav><Link className="header-contact" href="/#contact">Start a conversation <ArrowUpRight size={15} /></Link></header>
    <section className="archive-intro section-wrap"><div className="section-kicker"><span>ARCHIVE / 001</span><span>SELECTED DIGITAL WORK</span></div><h1>A collection of<br /><span>things made.</span></h1><p>Web experiences from Sanzéi Soft. Each entry is presented as a project; no implied client endorsement, partnership or commercial result.</p><Link className="text-link" href="/"><ArrowDownLeft size={16} /> Back to studio</Link></section>
    <section className="archive-content section-wrap" aria-labelledby="archive-heading"><div className="archive-toolbar"><div><span className="filter-label"><Filter size={14} /> FILTER PROJECTS</span><div className="filter-list" role="group" aria-label="Filter projects by category">{categories.map((category) => <button className={activeCategory === category ? "filter-chip active" : "filter-chip"} type="button" key={category} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}</div></div><span className="archive-count">{String(visibleProjects.length).padStart(2, "0")} PROJECTS</span></div>
      <h2 id="archive-heading" className="sr-only">Project archive</h2>
      <div className="archive-grid">{visibleProjects.map((project, index) => <article className="archive-card" id={project.slug} key={project.slug}><Link className="archive-visual" href={`/projects/${project.slug}`} aria-label={`Read about ${project.title}`}><img src={project.image || "/placeholder.svg?height=780&width=1200"} alt={`${project.title} website preview`} loading="lazy" /><span className="archive-card-open"><ArrowUpRight size={17} /></span><span className="archive-card-number">{String(index + 1).padStart(2, "0")}</span></Link><div className="archive-meta"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div><p>{project.description}</p></div><div className="archive-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{project.link && <a className="text-link archive-external" href={project.link} target="_blank" rel="noreferrer">Project link <ArrowUpRight size={14} /></a>}</article>)}</div>
      {visibleProjects.length === 0 && <p className="archive-empty">No projects in this category yet.</p>}
    </section>
    <footer className="site-footer archive-footer"><Link className="footer-brand" href="/">SANZÉI SOFT<span>© 2026</span></Link><p>Just enjoy the process.</p><Link href="/#contact">Say hello ↗</Link></footer>
  </main>
}
