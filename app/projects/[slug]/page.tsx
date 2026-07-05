import { projects } from "@/data/projects";
import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="px-6 py-32 text-center">
        <h1 className="text-2xl font-bold">Project not found</h1>
        <Link href="/#projects" className="mt-4 inline-block text-sm underline">
          ← Back to Projects
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-4xl px-6 py-32">
      <Link href="/#projects" className="text-sm text-gray-500 underline">
        ← Back to Projects
      </Link>

      {/* Cover image placeholder */}
      <div className="my-8 h-64 w-full rounded-2xl bg-gray-200" />

      {/* Title */}
      <h1 className="text-4xl font-bold">{project.title}</h1>

      {/* Tags */}
      <div className="mt-3 flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs">
            {tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="mt-6 text-gray-600">{project.description}</p>

      {/* Tech Stack */}
      <h2 className="mt-8 font-semibold">Tech Stack</h2>
      <div className="mt-2 flex flex-wrap gap-2">
        {project.techStack.map((tech) => (
          <span key={tech} className="rounded-full border px-3 py-1 text-xs">
            {tech}
          </span>
        ))}
      </div>

      {/* Links */}
      <div className="mt-8 flex gap-4">
        {project.liveUrl && (
          <a href={project.liveUrl} target="_blank" className="rounded-full bg-black px-6 py-2 text-sm text-white">
            Live Demo
          </a>
        )}
        {project.githubUrl && (
          <a href={project.githubUrl} target="_blank" className="rounded-full border px-6 py-2 text-sm">
            GitHub
          </a>
        )}
      </div>
    </main>
  );
}
