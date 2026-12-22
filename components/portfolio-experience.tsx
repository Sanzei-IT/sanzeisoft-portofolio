"use client"

import dynamic from "next/dynamic"
import Link from "next/link"
import { ArrowDown, ArrowRight, ArrowUpRight, Asterisk, Menu, X } from "lucide-react"
import { useState } from "react"

type PortfolioProject = {
  slug: string
  title: string
  description: string
  category: string
  image: string
  tags: string[]
  link?: string
}

const DigitalCore = dynamic(() => import("@/components/digital-core"), {
  ssr: false,
  loading: () => <div className="core-fallback" aria-hidden="true"><span>SS</span></div>,
})

const navLinks = [
  { label: "Work", href: "/projects" },
  { label: "Studio", href: "#studio" },
  { label: "Expertise", href: "#expertise" },
  { label: "Services", href: "#services" },
]

const services = [
  { number: "01", title: "Web experiences", detail: "Business websites, landing pages and digital homes shaped around their purpose." },
  { number: "02", title: "Interface & identity", detail: "UI/UX design and visual systems that bring clarity to every screen." },
  { number: "03", title: "Launch & infrastructure", detail: "Domain setup, DNS configuration, hosting integration and Vercel deployment." },
  { number: "04", title: "Commerce & applications", detail: "E-commerce builds, premium application access and digital subscriptions." },
  { number: "05", title: "Care & IT support", detail: "Website maintenance, practical IT support and ongoing digital solutions." },
]

const tools = [
  { name: "Next.js", slug: "nextdotjs" }, { name: "React", slug: "react" }, { name: "TypeScript", slug: "typescript" }, { name: "Tailwind CSS", slug: "tailwindcss" }, { name: "JavaScript", slug: "javascript" },
  { name: "HTML & CSS", slug: "html5" }, { name: "GitHub", slug: "github" }, { name: "Three.js", slug: "threedotjs" },
]

export default function PortfolioExperience({ projects }: { projects: PortfolioProject[] }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const featured = projects.slice(0, 3)

  return (
    <main>
      <header className="site-header">
        <Link className="brand-mark" href="/" aria-label="Sanzéi Soft home">
          <span className="brand-glyph">S<span>.</span></span>
          <span className="brand-name">SANZÉI<br />SOFT</span>
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
        </nav>
        <a className="header-contact" href="#contact">Let&apos;s talk <ArrowUpRight size={15} aria-hidden="true" /></a>
        <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
        {menuOpen && <nav className="mobile-nav" aria-label="Mobile navigation">{navLinks.map((item) => <a onClick={() => setMenuOpen(false)} href={item.href} key={item.label}>{item.label}<ArrowUpRight size={16} /></a>)}<a href="#contact" onClick={() => setMenuOpen(false)}>Let&apos;s talk<ArrowUpRight size={16} /></a></nav>}
      </header>

      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot" /> Independent digital studio <span className="eyebrow-divider">/</span> Probolinggo, ID</div>
          <h1 id="hero-title">Make room<br />for <span>what&apos;s next.</span></h1>
          <p className="hero-lede">Sanzéi Soft explores the space where considered design meets the digital craft—building useful, expressive experiences for the web.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#work">Explore selected work <ArrowDown size={16} aria-hidden="true" /></a>
            <a className="text-link" href="#studio">Meet the studio <ArrowRight size={15} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="hero-art" role="img" aria-label="Three-dimensional gold digital core representing the Sanzéi Soft studio">
          <div className="scene-label scene-label-top"><span>FIELD / 001</span><span>WEBGL STUDY</span></div>
          <DigitalCore />
          <div className="scene-orbit orbit-one" aria-hidden="true" />
          <div className="scene-orbit orbit-two" aria-hidden="true" />
          <div className="scene-caption"><span className="caption-cross"><Asterisk size={16} /></span><span>Ideas, given dimension.<br /><b className="font-serif">Just enjoy the process.</b></span></div>
          <span className="scene-coordinate" aria-hidden="true">07° 53&apos; 14.8&quot; S<br />113° 13&apos; 08.2&quot; E</span>
        </div>
        <div className="hero-foot"><span>Scroll to explore</span><span className="foot-line" /><span>01 / 04</span></div>
      </section>

      <section className="intro-section section-wrap" id="studio">
        <div className="section-kicker"><span>01</span><span>THE STUDIO</span></div>
        <div className="intro-grid">
          <h2>Independent by nature.<br /><span>Curious by design.</span></h2>
          <div className="intro-copy">
            <p>Sanzéi Soft is an independent digital studio founded by Sandi Zawabi Alallah in Probolinggo, East Java. Since 2024, the studio has been a space to learn, make, and bring thoughtful digital ideas to life.</p>
            <p>From a clear first landing page to a more involved product experience, each project starts with understanding what it needs to do—and who it needs to serve.</p>
            <a className="text-link" href="#contact">A little more about us <ArrowRight size={15} /></a>
          </div>
        </div>
        <div className="studio-stamp"><span>EST.</span><strong>24</strong><span>EAST JAVA<br />INDONESIA</span></div>
      </section>

      <section className="work-section section-wrap" id="work">
        <div className="section-heading">
          <div><div className="section-kicker"><span>02</span><span>SELECTED WORK</span></div><h2>Made to be <span>explored.</span></h2></div>
          <Link className="text-link archive-link" href="/projects">Open project archive <ArrowUpRight size={16} /></Link>
        </div>
        {featured.length ? <div className="featured-grid">{featured.map((project, index) => <article className={`project-card project-card-${index + 1}`} key={project.slug}>
          <Link href={`/projects/${project.slug}`} className="project-visual" aria-label={`View ${project.title} in the project archive`}>
            <div className="project-window"><div className="window-bar"><span /><span /><span /><small>{project.category}</small></div><img src={project.image || "/placeholder.svg?height=780&width=1200"} alt={`${project.title} website preview`} loading="lazy" /></div>
            <span className="project-open"><ArrowUpRight size={18} /></span>
            <span className="project-index">0{index + 1}</span>
          </Link>
          <div className="project-card-info"><div><span className="project-category">{project.category}</span><h3>{project.title}</h3></div><p>{project.description}</p></div>
        </article>)}</div> : <div className="empty-work">Projects are being prepared. Check back soon.</div>}
        <div className="work-bottom"><span>Selected digital projects</span><Link className="button button-quiet" href="/projects">View all work <ArrowRight size={15} /></Link></div>
      </section>

      <section className="expertise-section section-wrap" id="expertise">
        <div className="section-kicker"><span>03</span><span>EXPERTISE & TOOLKIT</span></div>
        <div className="expertise-grid">
          <h2>Good work is<br />a <span>team sport.</span></h2>
          <div className="expertise-copy"><p>A practical, evolving toolkit for taking digital ideas from first sketch to a working experience. Technologies are tools, chosen to fit the work—not badges to collect.</p><div className="tool-cloud" aria-label="Technologies and tools"><div className="tool-row">{tools.slice(0, 5).map((tool) => <span className="tool-chip" key={tool.name}><img src={`https://cdn.simpleicons.org/${tool.slug}/b8a46a`} alt="" loading="lazy" />{tool.name}</span>)}</div><div className="tool-row tool-row-offset">{tools.slice(5).map((tool) => <span className="tool-chip" key={tool.name}><img src={`https://cdn.simpleicons.org/${tool.slug}/b8a46a`} alt="" loading="lazy" />{tool.name}</span>)}</div></div><p className="exploring-note"><span className="status-dot" /> Exploring in practice: real-time 3D, WebGL and motion.</p></div>
        </div>
      </section>

      <section className="services-section section-wrap" id="services">
        <div className="section-heading"><div><div className="section-kicker"><span>04</span><span>WHAT WE CAN HELP WITH</span></div><h2>Useful things,<br /><span>thoughtfully made.</span></h2></div><p className="services-intro">Digital services for the details that matter—from the first idea to what comes after launch.</p></div>
        <div className="service-list">{services.map((service) => <article className="service-row" key={service.number}><span className="service-number font-mono">{service.number}</span><h3>{service.title}</h3><p>{service.detail}</p><ArrowUpRight className="service-arrow" size={18} aria-hidden="true" /></article>)}</div>
        <p className="availability-note">Premium apps and digital subscriptions are offered as a service. Availability varies; no official reseller or platform partnership is implied.</p>
      </section>

      <section className="contact-section section-wrap" id="contact">
        <div className="contact-top"><div className="section-kicker"><span>05</span><span>START A CONVERSATION</span></div><span className="contact-orbit" aria-hidden="true"><span /></span></div>
        <h2>Have a good<br />idea in <span>mind?</span></h2>
        <div className="contact-bottom"><p>Tell us what you&apos;re working on. We&apos;ll take it from there, one thoughtful step at a time.</p><a className="button button-primary" href="mailto:sandissoft@sanzeisoft.com">Write to Sanzéi Soft <ArrowUpRight size={16} /></a></div>
        <div className="contact-details"><span>Probolinggo, East Java, Indonesia</span><a href="mailto:sandissoft@sanzeisoft.com">sandissoft@sanzeisoft.com</a><span>Founded 2024</span></div>
      </section>

      <footer className="site-footer"><Link className="footer-brand" href="/">SANZÉI SOFT<span>© 2026</span></Link><p>Just enjoy the process.</p><a href="#home">Back to top ↑</a></footer>
    </main>
  )
}
