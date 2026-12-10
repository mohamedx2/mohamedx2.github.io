import Image from "next/image";
import { PORTFOLIO_DATA } from "../constants/portfolio";
import { SITE_TITLE } from "../constants/site";
import MastheadActions from "./components/MastheadActions";
import ProjectCard from "./components/ProjectCard";
import ReelVideo from "./components/ReelVideo";
import SectionNav from "./components/SectionNav";
import StructuredData from "./components/StructuredData";
import { ArrowUpRight } from "./components/Icons";

const SIDEBAR_IMG_SIZES = "(min-width: 1024px) 360px, (min-width: 768px) 80vw, 100vw";

function SectionLabel({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <h2 id={id} className="mb-4 inline-block bg-primary px-2 py-1 font-label-caps text-label-caps text-on-primary">
      {children}
    </h2>
  );
}

export default function Home() {
  const { header, profile, projects, education, achievements, hackathons, openSource, technicalLedger, focusAreas, socials, copyright, footerTags } =
    PORTFOLIO_DATA;

  return (
    <>
      <StructuredData />

      <header className="mx-auto flex w-full max-w-container-max flex-col items-center justify-center px-margin-mobile py-6 md:px-margin-desktop">
        <div className="mb-4 flex w-full items-center justify-between">
          <span className="font-label-caps text-label-caps text-secondary">ESTABLISHED {header.established}</span>
          <MastheadActions title={SITE_TITLE} />
        </div>
        <p className="reveal text-center font-display-lg text-5xl font-bold uppercase leading-none tracking-tighter text-primary sm:text-6xl md:text-display-lg">
          {header.title}
        </p>
        <div className="mt-4 flex w-full flex-wrap items-center justify-center gap-x-6 gap-y-1 border-y border-primary px-4 py-2 sm:justify-between">
          <span className="font-label-caps text-label-caps text-primary">{header.edition}</span>
          <span className="font-label-caps text-label-caps text-primary">{header.volume}</span>
          <span className="font-label-caps text-label-caps text-primary">{header.location}</span>
        </div>
      </header>

      <SectionNav />

      <main id="main" className="mx-auto mt-stack-md max-w-container-max px-margin-mobile md:mt-stack-lg md:px-margin-desktop">
        <div className="newspaper-grid">
          {/* Left column: profile, about, projects */}
          <div className="col-span-12 space-y-gutter lg:col-span-8">
            <section id="front-page" aria-label="Profile" className="border-b border-primary pb-stack-md">
              <div className="grid grid-cols-1 gap-gutter md:grid-cols-2">
                <figure className="group relative">
                  <Image
                    src={profile.image.src}
                    alt={`Portrait of ${profile.name.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase())}`}
                    width={profile.image.width}
                    height={profile.image.height}
                    priority
                    sizes="(min-width: 1024px) 380px, (min-width: 768px) 50vw, 100vw"
                    className="press-photo h-auto w-full border border-primary"
                  />
                  <figcaption className="mt-2 font-label-caps text-[10px] uppercase italic">{profile.imageCaption}</figcaption>
                </figure>
                <div className="flex flex-col justify-center">
                  <span className="mb-4 inline-block w-fit bg-primary px-2 py-1 font-label-caps text-label-caps text-on-primary">{profile.breakingText}</span>
                  <h1 className="mb-4 font-display-lg text-4xl font-bold leading-tight sm:text-5xl">{profile.name}</h1>
                  <p className="border-t border-primary pt-4 font-headline-md text-2xl leading-snug sm:text-headline-md">{profile.title}</p>
                  <a
                    href="#contact"
                    className="no-print mt-6 inline-flex w-fit items-center gap-2 border border-primary px-4 py-2 font-label-caps text-label-caps transition-colors hover:bg-primary hover:text-on-primary"
                  >
                    GET IN TOUCH <ArrowUpRight />
                  </a>
                </div>
              </div>
            </section>

            <section aria-label="About" className="columns-1 gap-stack-md space-y-gutter border-b border-primary pb-stack-lg md:columns-2">
              {profile.paragraphs.map((p, idx) => (
                <p key={idx} className={`${idx === 0 ? "drop-cap " : ""}text-justify font-body-lg text-body-lg leading-relaxed hyphens-auto`}>
                  {p}
                </p>
              ))}
              <blockquote className="my-6 border-l-4 border-primary pl-4 font-quote text-quote italic">&ldquo;{profile.quote}&rdquo;</blockquote>
            </section>

            <section aria-labelledby="projects">
              <div className="mb-stack-md flex items-center gap-4">
                <h2 id="projects" className="bg-primary px-4 py-2 font-label-caps text-label-caps text-on-primary">
                  LATEST DISPATCHES: FEATURED PROJECTS
                </h2>
                <div className="flex-grow border-t border-primary" aria-hidden />
              </div>

              <div className="space-y-gutter">
                {projects.map((project, idx) => (
                  <ProjectCard key={project.id} project={project} index={idx} isLast={idx === projects.length - 1} />
                ))}
              </div>
            </section>
          </div>

          {/* Right column: record, awards, skills */}
          <aside className="col-span-12 space-y-stack-lg lg:col-span-4 lg:border-l lg:border-primary lg:pl-gutter">
            <section aria-labelledby="education" className="border border-primary bg-surface-container p-4">
              <h2 id="education" className="mb-4 border-b border-primary pb-1 font-label-caps text-label-caps">
                ACADEMIC RECORD
              </h2>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={edu.institution} className={idx < education.length - 1 ? "border-b border-outline-variant pb-4" : ""}>
                    <p className="font-label-caps text-[10px] text-on-secondary-container">INSTITUTION{edu.date ? ` • ${edu.date}` : ""}</p>
                    <h3 className="font-headline-md text-lg font-bold uppercase">{edu.institution}</h3>
                    <p className="font-body-md italic">{edu.location}</p>
                    <p className="mt-1 font-body-md">{edu.degree}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="achievements" className="border-t-2 border-primary pt-4">
              <SectionLabel id="achievements">ACHIEVEMENTS &amp; CERTIFICATIONS</SectionLabel>
              <div className="space-y-6">
                {achievements.map((group) => (
                  <div key={group.category} className="border-b border-outline pb-4">
                    <p className="mb-3 font-label-caps text-[10px]">{group.category}</p>
                    <div className="space-y-5">
                      {group.items.map((item) => (
                        <div key={item.title} className="group">
                          <h3 className="font-headline-md text-sm font-bold">{item.title}</h3>
                          {item.date && <p className="font-label-caps text-[9px] text-on-secondary-container">{item.date}</p>}
                          <p className="mt-1 font-body-md text-[13px] text-on-surface-variant">{item.description}</p>
                          {item.image && (
                            <Image
                              src={item.image.src}
                              alt={item.title}
                              width={item.image.width}
                              height={item.image.height}
                              sizes={SIDEBAR_IMG_SIZES}
                              className="press-photo mt-2 h-auto w-full border border-primary"
                            />
                          )}
                          {item.link && (
                            <a
                              href={item.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="mt-2 inline-flex items-center gap-1 border border-primary px-2 py-0.5 font-label-caps text-[10px] transition-colors hover:bg-primary hover:text-on-primary"
                            >
                              VIEW BADGE <ArrowUpRight />
                            </a>
                          )}
                          {item.video && <ReelVideo src={item.video} title={item.title} />}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="hackathons" className="border-t-2 border-primary pt-4">
              <SectionLabel id="hackathons">HACKATHONS &amp; COMPETITIONS</SectionLabel>
              <ol className="space-y-3">
                {hackathons.map((h) => (
                  <li key={h.event} className="group border-b border-outline-variant pb-3">
                    <div className="flex items-start gap-3">
                      <span className="min-w-[44px] font-display-lg text-xl leading-none">{h.place}</span>
                      <div className="flex-1">
                        <h3 className="font-headline-md text-sm font-bold">{h.event}</h3>
                        {h.org && <p className="font-label-caps text-[9px] text-on-secondary-container">{h.org}</p>}
                        {h.date && <p className="font-label-caps text-[9px] text-secondary">{h.date}</p>}
                      </div>
                    </div>
                    {h.image && (
                      <Image
                        src={h.image.src}
                        alt={`${h.event}: ${h.place.toLowerCase()} place`}
                        width={h.image.width}
                        height={h.image.height}
                        sizes={SIDEBAR_IMG_SIZES}
                        className="press-photo mt-2 aspect-video w-full border border-primary object-cover"
                      />
                    )}
                  </li>
                ))}
              </ol>
            </section>

            <section aria-labelledby="open-source" className="border-t-2 border-primary pt-4">
              <SectionLabel id="open-source">OPEN SOURCE</SectionLabel>
              <ul className="flex flex-wrap gap-2">
                {openSource.map((project) => (
                  <li key={project.name}>
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 border border-primary px-2 py-1 font-label-caps text-[10px] transition-colors hover:bg-primary hover:text-on-primary"
                    >
                      {project.name} <ArrowUpRight />
                    </a>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby="skills">
              <SectionLabel id="skills">TECHNICAL LEDGER</SectionLabel>
              <div className="space-y-6">
                {technicalLedger.map((item) => (
                  <div key={item.category} className="border-b border-outline pb-2">
                    <h3 className="mb-2 font-label-caps text-[10px]">{item.category}</h3>
                    <ul className="flex flex-wrap gap-1">
                      {item.skills.map((skill) => (
                        <li key={skill} className="border border-primary px-2 py-0.5 font-label-caps text-[10px]">
                          {skill}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="focus" className="border-t-2 border-primary pt-4">
              <h2 id="focus" className="mb-4 font-headline-md text-xl italic">
                Editor&apos;s Focus
              </h2>
              <ul className="space-y-4">
                {focusAreas.map((area) => (
                  <li key={area.number} className="flex items-start gap-4">
                    <span className="font-display-lg text-2xl leading-none">{area.number}</span>
                    <div>
                      <h3 className="font-label-caps text-[11px]">{area.title}</h3>
                      <p className="font-body-md text-sm">{area.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>

            <div className="bg-primary-container p-4 font-mono text-[10px] leading-relaxed text-on-primary-container" aria-label="Code excerpt from the Baraqex reactivity core">
              <div className="mb-2 flex gap-2" aria-hidden>
                <div className="h-2 w-2 rounded-full bg-red-500" />
                <div className="h-2 w-2 rounded-full bg-yellow-500" />
                <div className="h-2 w-2 rounded-full bg-green-500" />
              </div>
              <pre className="whitespace-pre-wrap">
                <code>
                  <span className="text-on-tertiary-container">{"// BARAQEX_CORE.ts\n"}</span>
                  <span className="text-primary-fixed">{"export const reactive = (target) => {\n"}</span>
                  {"  return new Proxy(target, {\n    set(obj, prop, val) {\n      const result = Reflect.set(...arguments);\n      triggerReRender();\n      return result;\n    }\n  });\n"}
                  <span className="text-primary-fixed">{"};"}</span>
                </code>
              </pre>
            </div>
          </aside>
        </div>
      </main>

      <footer
        id="contact"
        className="mx-auto mt-stack-lg flex w-full max-w-container-max flex-col items-center gap-stack-md border-t border-primary px-margin-mobile py-12 text-center md:px-margin-desktop"
      >
        <h2 className="font-display-lg text-3xl italic">Letters to the Editor</h2>
        <p className="max-w-xl font-body-md text-on-surface-variant">
          Open to engineering roles, collaborations and speaking invitations. The fastest way to reach me is LinkedIn or GitHub.
        </p>
        <ul className="mb-4 flex w-full flex-wrap justify-center gap-x-stack-md gap-y-3 border-b border-outline-variant pb-4">
          {socials.map((social) => (
            <li key={social.name}>
              <a
                className="inline-flex items-center gap-1 font-label-caps text-label-caps text-primary decoration-1 underline-offset-4 hover:underline"
                href={social.url}
                target="_blank"
                rel="noopener noreferrer me"
              >
                {social.name} <ArrowUpRight />
              </a>
            </li>
          ))}
        </ul>
        <p className="font-label-caps text-label-caps font-bold">{copyright}</p>
        <div className="mt-2 flex flex-wrap justify-center gap-x-6 gap-y-1">
          {footerTags.map((tag) => (
            <span key={tag} className="font-body-md text-sm text-secondary">
              {tag}
            </span>
          ))}
        </div>
      </footer>
    </>
  );
}
