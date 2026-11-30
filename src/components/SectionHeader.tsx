import { eyebrow } from "./ui";

export function SectionHeader({ id, index, label, heading }: { id: string; index: string; label: string; heading: string }) {
  return (
    <div data-reveal className="mb-10 space-y-3">
      <p className={eyebrow}>
        <span className="text-accent">{index}</span> {label}
      </p>
      <h2 id={id} className="font-display max-w-3xl text-balance text-heading-32 sm:text-heading-40">
        {heading}
      </h2>
    </div>
  );
}
