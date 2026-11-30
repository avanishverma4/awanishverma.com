import { ArrowRightIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import Image from "next/image";
import Link from "next/link";
import { moreProjectIds, projects, ui, type Project } from "@/content/site";
import { DesignCanvas } from "./DesignCanvas";
import { badge, eyebrow, interactiveCard } from "./ui";

export const workPath = (project: Project) => `/work/${project.slug}`;
export const workIndex = (project: Project) => String(projects.indexOf(project) + 1).padStart(2, "0");

type Variant = "feature" | "wide" | "standard";

// Bento tiles for the four design case studies (lg: 6 columns). DOCTO leads as a 4×2 feature with
// XpertOnline and the Academy of Dental Excellence stacked beside it; i2i CONNECT runs the full width
// below as a wide row, image beside text.
// Below lg there are 2 columns: the feature and the wide row span both (image above text), and the
// other two pair up. Below sm those two are small tiles (cover, number, title, category).
const bentoLayout: Record<string, { tile: string; variant: Variant }> = {
  "project-4": { tile: "col-span-2 lg:col-span-4 lg:row-span-2", variant: "feature" },
  "project-1": { tile: "lg:col-span-2", variant: "standard" },
  "project-5": { tile: "lg:col-span-2", variant: "standard" },
  "project-10": { tile: "col-span-2 lg:col-span-6", variant: "wide" },
};

const imageFrame: Record<Variant, string> = {
  feature: "aspect-[16/10] lg:aspect-auto lg:min-h-80 lg:flex-1",
  wide: "aspect-[16/10] sm:aspect-[2/1] lg:aspect-auto lg:min-h-72 lg:w-7/12 lg:shrink-0 lg:border-b-0 lg:border-r",
  standard: "aspect-[16/10]",
};

const imageSizes: Record<Variant, string> = {
  feature: "(min-width: 1024px) 760px, (min-width: 640px) 100vw, 100vw",
  wide: "(min-width: 1024px) 680px, 100vw",
  standard: "(min-width: 1024px) 380px, 50vw",
};

// The whole card is one link to the project's case study page.
function ProjectCard({ project, variant }: { project: Project; variant: Variant }) {
  const t = ui.projects;
  // The six tiles that pair up below lg; below sm they are small.
  const small = variant === "standard";
  return (
    <Link
      href={workPath(project)}
      data-hover="card"
      aria-label={`${t.openCaseStudy}${project.title}`}
      className={`${interactiveCard} group flex h-full w-full flex-col overflow-hidden text-left ${variant === "wide" ? "lg:flex-row" : ""}`}
    >
      <span className={`relative block w-full overflow-hidden border-b border-line bg-media ${imageFrame[variant]}`}>
        <Image
          src={project.cover.src}
          alt=""
          fill
          sizes={imageSizes[variant]}
          data-hover-media
          // Dark theme: white-backed covers are dimmed slightly so they do not glare; full brightness on hover.
          // The zoom on hover is GSAP (HoverMotion).
          className="object-cover object-top transition-[filter] duration-300 ease-out dark:brightness-90 dark:group-hover:brightness-100"
        />
      </span>
      {/* In the feature tile only the image grows to fill the two rows; elsewhere the text block does. */}
      <span className={`flex flex-col gap-2 ${variant === "feature" ? "p-6" : variant === "wide" ? "flex-1 p-5 lg:p-8" : "flex-1 p-5"} ${small ? "max-sm:gap-1 max-sm:p-3" : ""}`}>
        <span className="font-mono text-label-12 text-fg-secondary">{workIndex(project)}</span>
        <span className={`font-display text-balance ${variant === "feature" ? "text-heading-24" : "text-heading-20"} ${small ? "max-sm:text-heading-16" : ""}`}>{project.title}</span>
        {/* A small tile has no room for the tagline; the case study opens with it. */}
        <span className={`text-copy-14 text-fg-secondary ${small ? "max-sm:hidden" : ""}`}>{project.tagline}</span>
        {(variant === "feature" || variant === "wide") && (
          <span className="flex flex-wrap gap-2 pt-1">
            {project.techStack.map((tech) => (
              <span key={tech} className={badge}>
                {tech}
              </span>
            ))}
          </span>
        )}
        {/* On a small tile the category may wrap; the arrow stays beside it, at the bottom right. */}
        <span className={`mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-1 pt-2 ${small ? "max-sm:flex-nowrap max-sm:items-end max-sm:gap-x-2" : ""}`}>
          <span className="font-mono text-label-12 text-fg-secondary">{project.category}</span>
          {/* Visible cue that the card leads to a case study; hover effects alone do not exist on touch. */}
          <span className="inline-flex items-center gap-1 text-label-13 font-medium text-fg">
            {/* A small tile keeps the arrow only. */}
            <span className={small ? "max-sm:hidden" : ""}>{t.viewCaseStudy}</span>
            <PikaIcon icon={ArrowRightIcon} size={16} data-hover-arrow className="text-accent" />
          </span>
        </span>
      </span>
    </Link>
  );
}

const featured = projects.filter((p) => !moreProjectIds.includes(p.id));
const more = projects.filter((p) => moreProjectIds.includes(p.id));

// Data analysis and small tools: one compact row each, text only, so their screenshots (terminals,
// dark utilities) do not compete with the design case studies above. Each still opens its case study.
function MoreList() {
  const t = ui.projects;
  return (
    <div data-reveal className="mt-12 sm:mt-16">
      <h3 id="more-heading" className={eyebrow}>
        <span className="text-accent">{t.more.eyebrow}</span> · {t.more.heading}
      </h3>
      <ul aria-labelledby="more-heading" className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-4">
        {more.map((project) => (
          <li key={project.id}>
            <Link
              href={workPath(project)}
              data-hover="card"
              aria-label={`${t.openCaseStudy}${project.title}`}
              className={`${interactiveCard} group flex h-full items-start gap-4 p-4 sm:p-5`}
            >
              <span className="font-mono text-label-12 text-fg-secondary">{workIndex(project)}</span>
              <span className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-heading-16">{project.title}</span>
                <span className="text-copy-14 text-fg-secondary">{project.tagline}</span>
                <span className="mt-1 font-mono text-label-12 text-fg-secondary">{project.category}</span>
              </span>
              <PikaIcon icon={ArrowRightIcon} size={16} data-hover-arrow className="mt-0.5 shrink-0 text-accent" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectGrid() {
  return (
    <>
      <ul data-card-reveal className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-6">
        {featured.map((project) => (
          <li key={project.id} className={bentoLayout[project.id]?.tile}>
            <ProjectCard project={project} variant={bentoLayout[project.id]?.variant ?? "standard"} />
          </li>
        ))}
      </ul>
      <DesignCanvas />
      <MoreList />
    </>
  );
}
