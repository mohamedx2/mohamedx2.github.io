const SECTIONS = [
  { id: "front-page", label: "Front Page" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "achievements", label: "Achievements" },
  { id: "hackathons", label: "Hackathons" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

export default function SectionNav() {
  return (
    <nav aria-label="Sections" className="no-print sticky top-0 z-40 border-b border-primary bg-surface/95 backdrop-blur supports-[backdrop-filter]:bg-surface/80">
      <ul className="mx-auto flex max-w-container-max gap-6 overflow-x-auto px-margin-mobile py-3 [scrollbar-width:none] md:justify-center md:px-margin-desktop">
        {SECTIONS.map((s) => (
          <li key={s.id} className="shrink-0">
            <a href={`#${s.id}`} className="font-label-caps text-label-caps text-primary underline-offset-4 decoration-1 hover:underline">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
