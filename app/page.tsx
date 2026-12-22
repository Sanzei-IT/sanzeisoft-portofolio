import PortfolioExperience from "@/components/portfolio-experience"
import { cms } from "@/lib/cms"

export const dynamic = "force-static"

export default async function Home() {
  const projects = (await cms.getEntries("projects"))
    .filter((project) => project.data.status === "published")
    .map((project) => ({
      slug: project.slug,
      title: project.data.title,
      description: project.data.description ?? "A digital project from Sanzéi Soft.",
      category: project.data.category,
      image: project.data.image ?? "",
      tags: project.data.tags,
      link: project.data.link,
    }))

  return <PortfolioExperience projects={projects} />
}
