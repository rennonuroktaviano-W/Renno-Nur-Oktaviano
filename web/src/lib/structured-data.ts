import { siteConfig } from "@/lib/config";
import { projects, skills } from "@/lib/projects";
import { joinUrl } from "@/utils/join-url";

const home = joinUrl(siteConfig.url, "");
const person = { "@id": `${home}#person` };

/** Data untuk mesin pencari: siapa pemilik website ini dan apa saja karyanya. */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${home}#website`,
      url: home,
      name: siteConfig.name,
      inLanguage: "en",
      publisher: person,
    },
    {
      "@type": "ProfilePage",
      "@id": `${home}#profile`,
      url: home,
      name: siteConfig.title,
      isPartOf: { "@id": `${home}#website` },
      mainEntity: person,
    },
    {
      "@type": "Person",
      ...person,
      name: siteConfig.name,
      url: home,
      image: joinUrl(siteConfig.url, "opengraph-image.png"),
      jobTitle: "Software Engineer",
      description: siteConfig.description,
      address: { "@type": "PostalAddress", addressCountry: "ID" },
      knowsAbout: skills,
      sameAs: siteConfig.socials.map((social) => social.href),
    },
    ...projects.map((project) => ({
      "@type": "SoftwareSourceCode",
      name: project.name,
      description: project.summary,
      url: project.live ?? `${home}#${project.slug}`,
      codeRepository: project.repo,
      keywords: project.stack.join(", "),
      author: person,
    })),
  ],
};
