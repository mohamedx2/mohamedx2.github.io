import { PORTFOLIO_DATA } from "../../constants/portfolio";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "../../constants/site";

export default function StructuredData() {
  const personId = `${SITE_URL}/#person`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": personId,
        name: "Mohamed Ali Hamroun",
        alternateName: "mohamedx2",
        jobTitle: "Full-Stack Developer & Systems Engineer",
        description: SITE_DESCRIPTION,
        url: SITE_URL,
        image: `${SITE_URL}/profile.jpg`,
        address: { "@type": "PostalAddress", addressLocality: "Sousse", addressCountry: "TN" },
        nationality: { "@type": "Country", name: "Tunisia" },
        sameAs: [
          "https://github.com/mohamedx2",
          "https://www.linkedin.com/in/mohamed-ali-hamroun-486573314/",
          "https://www.npmjs.com/package/baraqex",
          "https://mohamed-ali-hamroun-portfolio.vercel.app",
        ],
        knowsAbout: [
          "Full-Stack Development",
          "Systems Engineering",
          "TypeScript",
          "Go",
          "Python",
          "React",
          "Next.js",
          "Framework Engineering",
          "WebAssembly",
          "Server-Side Rendering",
          "LSM Trees",
          "Machine Learning",
          "Anomaly Detection",
          "AI Agents",
          "Real-Time Collaboration",
          "Open Source",
        ],
        hasCredential: [
          {
            "@type": "EducationalOccupationalCredential",
            name: "AWS Academy Graduate — Cloud Foundations",
            url: "https://www.credly.com/badges/b4fbc187-cb9e-4278-9e51-a32a38c8bec6/",
          },
        ],
        alumniOf: PORTFOLIO_DATA.education.slice(0, 2).map((edu) => ({
          "@type": "EducationalOrganization",
          name: edu.institution,
          address: { "@type": "PostalAddress", addressLocality: edu.location.split(",")[0], addressCountry: "TN" },
        })),
        memberOf: {
          "@type": "Organization",
          name: "GDG On Campus EPI",
          description: "Google Developer Group On Campus — Core Team Member",
        },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: SITE_NAME,
        mainEntity: { "@id": personId },
        inLanguage: "en",
      },
      {
        "@type": "ItemList",
        name: "Featured projects",
        itemListElement: PORTFOLIO_DATA.projects.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "SoftwareSourceCode",
            name: p.title,
            description: p.description,
            url: `${SITE_URL}/#project-${p.id}`,
            codeRepository: p.links?.find((l) => l.label === "GITHUB")?.url,
            keywords: p.skills.join(", "),
            author: { "@id": personId },
          },
        })),
      },
      ...PORTFOLIO_DATA.projects
        .filter((p) => p.video)
        .map((p) => ({
          "@type": "VideoObject",
          name: `${p.title} — demo`,
          description: p.description,
          thumbnailUrl: `${SITE_URL}${p.video!.poster.src}`,
          contentUrl: `${SITE_URL}${p.video!.src}`,
          uploadDate: p.video!.uploadDate,
          duration: p.video!.isoDuration,
          creator: { "@id": personId },
        })),
    ],
  };

  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: all values are static strings from this repo.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
