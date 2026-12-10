import Image from "next/image";
import type { Project } from "../../constants/portfolio";
import ProjectTag from "./ProjectTag";
import ProjectVideo from "./ProjectVideo";
import { ArrowUpRight } from "./Icons";

function ProjectVisual({ project, priority }: { project: Project; priority?: boolean }) {
  const { image } = project;

  if (project.video) {
    return <ProjectVideo video={project.video} title={project.title} />;
  }

  if (!image) {
    return (
      <div className="press-plate flex aspect-[4/3] w-full flex-col justify-between border border-primary p-4" aria-hidden>
        <span className="font-label-caps text-[9px] tracking-[0.3em] text-on-primary/60">{project.tag}</span>
        <span className="font-display-lg text-3xl leading-none tracking-tight sm:text-4xl">{project.plate ?? project.title}</span>
        <span className="font-mono text-[10px] text-on-primary/60">{project.date ?? ""}</span>
      </div>
    );
  }

  const contain = image.fit === "contain";
  return (
    <Image
      src={image.src}
      alt={`${project.title} screenshot`}
      width={image.width}
      height={image.height}
      priority={priority}
      sizes={project.highlight ? "(min-width: 1024px) 260px, (min-width: 768px) 33vw, 100vw" : "(min-width: 1024px) 390px, (min-width: 768px) 50vw, 100vw"}
      className={`press-photo w-full border border-primary ${contain ? "h-auto bg-[#0F1115] object-contain p-2" : "aspect-[4/3] object-cover"}`}
      style={image.position ? { objectPosition: image.position } : undefined}
    />
  );
}

export default function ProjectCard({ project, index, isLast }: { project: Project; index: number; isLast: boolean }) {
  const flip = !project.highlight && index % 2 === 0;
  const visualCols = project.highlight ? "md:col-span-4" : "md:col-span-6";
  const textCols = project.highlight ? "md:col-span-8" : "md:col-span-6";

  return (
    <article
      id={`project-${project.id}`}
      className={`newspaper-grid group border-b pb-stack-md ${isLast ? "border-primary" : "border-outline-variant"} ${project.highlight ? "bg-surface-container-low p-4" : ""}`}
    >
      <div className={`col-span-12 flex items-start ${visualCols} ${flip ? "md:order-2" : ""}`}>
        <div className="w-full">
          <ProjectVisual project={project} priority={project.highlight} />
          {project.badge && <p className="mt-2 text-center font-label-caps text-[9px] italic">{project.badge}</p>}
        </div>
      </div>

      <div className={`col-span-12 flex flex-col justify-between ${textCols} ${flip ? "md:order-1" : ""}`}>
        <div>
          {project.date && <p className="mb-1 font-label-caps text-[10px] text-secondary">DATELINE: {project.date}</p>}
          <div className="flex flex-wrap items-start justify-between gap-3">
            <h3 className="font-headline-md text-2xl leading-tight sm:text-headline-md">{project.title}</h3>
            <ProjectTag tag={project.tag} highlight={project.highlight} />
          </div>
          <p className="mt-2 font-body-md text-on-surface-variant">{project.description}</p>
        </div>

        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.skills.map((skill) => (
            <li key={skill} className="border border-outline-variant bg-surface-container px-2 py-0.5 font-mono text-[11px]">
              {skill}
            </li>
          ))}
        </ul>

        {project.links && project.links.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-3">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title}: ${link.label.toLowerCase()} (opens in a new tab)`}
                className="inline-flex items-center gap-1 border border-primary px-2 py-1 font-label-caps text-[10px] transition-colors hover:bg-primary hover:text-on-primary"
              >
                {link.label}
                <ArrowUpRight />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
