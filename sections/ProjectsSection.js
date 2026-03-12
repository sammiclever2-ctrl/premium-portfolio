import { getGithubRepos } from "../lib/github";
import ProjectCard from "../components/ProjectCard";

export default async function ProjectsSection() {
  const repos = await getGithubRepos();

  return (
    <section id="projects" className="py-24 bg-black text-white">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center mb-16">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {repos.map((repo) => (
            <ProjectCard key={repo.id} repo={repo} />
          ))}
        </div>

      </div>
    </section>
  );
}