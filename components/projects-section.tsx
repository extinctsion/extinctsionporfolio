import { ProjectCard } from "./project-card"
// Edit public/projects.json to add or change projects.
import projects from "@/public/projects.json"

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">My Projects</h2>
          <p className="mt-4 text-muted-foreground max-w-md mx-auto">
            Here are some of the projects I've worked on. Check out my GitHub for more.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} {...project} />
          ))}
        </div>
      </div>
    </section>
  )
}
