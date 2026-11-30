import { ArrowRightIcon, GithubIcon, LinkedinIcon } from "@pikaicons/core-free";
import { PikaIcon } from "@pikaicons/react";
import Link from "next/link";
import { profile, ui } from "@/content/site";
import { DoctoDemo } from "./DoctoDemo";
import { button, container, eyebrow, subtleLink } from "./ui";

// One 1px-bordered frame split into cells.
// Row one: the intro (7 of 12 columns from lg, centred vertically against the taller demo) beside the
// DOCTO demo on a design canvas (5 columns).
// Row two: a strip with the two experience figures, the focus areas, and the profile links.
// Below lg the cells stack in that order.
export function Hero() {
  const t = ui.hero;
  const d = t.demo;

  return (
    <section id="hero" aria-labelledby="hero-heading" className={`${container} pb-10 pt-10 sm:pb-16 sm:pt-16`}>
      <div className="grid overflow-hidden rounded-lg border border-line lg:grid-cols-12">
        <div className="flex flex-col p-6 sm:p-10 lg:col-span-7 lg:justify-center lg:border-r lg:border-line lg:p-12">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1 text-label-13 text-fg-secondary">
            <span aria-hidden="true" className="size-2 rounded-full bg-success" />
            {t.status}
          </p>
          <h1 id="hero-heading" className="mt-8">
            <span className="font-display block text-heading-40 sm:text-heading-56">{profile.name}</span>
            <span className="mt-2 block text-heading-20 text-fg-secondary sm:text-heading-24">{t.role}</span>
          </h1>
          <p className="mt-6 max-w-xl text-balance text-copy-18 sm:text-copy-20 sm:leading-8">{t.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3 lg:mt-10">
            <a href="#projects" data-hover="magnetic" className={button("primary")}>
              {t.primaryCta}
            </a>
            <a href={profile.behance} target="_blank" rel="noopener noreferrer" data-hover="magnetic" className={button("secondary")}>
              {t.secondaryCta}
              <span className="sr-only">{ui.newTab}</span>
            </a>
          </div>
        </div>

        <figure className="design-canvas flex flex-col border-line max-lg:border-t lg:col-span-5">
          <div className="flex flex-1 justify-center overflow-hidden">
            <DoctoDemo label={d.label} />
          </div>
          <figcaption className="flex flex-wrap items-end justify-between gap-x-4 gap-y-2 border-t border-line bg-page px-6 py-4 sm:px-8">
            <span className="min-w-0 flex-1 basis-56">
              <span className={`${eyebrow} block`}>
                <span className="text-accent">{d.eyebrow}</span>
              </span>
              <span className="mt-1 block text-label-14">
                <span className="font-display font-semibold">{d.title}</span>{" "}
                <span className="text-fg-secondary">{d.caption}</span>
              </span>
            </span>
            <Link href={d.href} className={`${subtleLink} gap-1 text-fg`}>
              {d.linkLabel}
              <span className="sr-only">: {d.title}</span>
              <PikaIcon icon={ArrowRightIcon} size={16} className="text-accent" />
            </Link>
          </figcaption>
        </figure>

        <div className="grid border-t border-line sm:grid-cols-2 lg:col-span-12 lg:grid-cols-12">
          <dl className="grid grid-cols-2 divide-x divide-line max-sm:border-b max-sm:border-line sm:col-span-2 sm:border-b sm:border-line lg:col-span-5 lg:border-b-0 lg:border-r">
            {t.facts.map((fact) => (
              <div key={fact.label} className="flex flex-col-reverse justify-end px-6 py-5 sm:px-8">
                <dt className="mt-1 text-label-13 text-fg-secondary">{fact.label}</dt>
                <dd className="font-display text-heading-24">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <div className="px-6 py-5 max-sm:border-b max-sm:border-line sm:border-r sm:border-line sm:px-8 lg:col-span-4">
            <p id="hero-focus" className={eyebrow}>
              {t.focusLabel}
            </p>
            <ul aria-labelledby="hero-focus" className="mt-3 flex flex-wrap gap-2">
              {t.focus.map((item) => (
                <li key={item} className="rounded-sm border border-line-subtle bg-subtle px-2 py-1 text-label-13">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="px-6 py-5 sm:px-8 lg:col-span-3">
            <p className={eyebrow}>{t.connect}</p>
            <div className="mt-1 flex flex-wrap gap-x-5">
              {(
                [
                  ["GitHub", profile.github, GithubIcon],
                  ["LinkedIn", profile.linkedin, LinkedinIcon],
                ] as const
              ).map(([label, href, icon]) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" className={`${subtleLink} gap-1.5`}>
                  <PikaIcon icon={icon} size={16} />
                  {label}
                  <span className="sr-only">{ui.newTab}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
