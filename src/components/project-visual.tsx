import Image from "next/image";
import type { Project } from "@/data/site";

const FLOW = ["Read HubSpot", "Rank inactive", "Claude drafts", "Owner approves", "One task created"];

/** Screenshot when there is one; otherwise (Pilotito, private client work) its real pipeline as type. */
export function ProjectVisual({ project, priority = false, sizes }: { project: Project; priority?: boolean; sizes: string }) {
  if (project.image) {
    return (
      <Image
        src={project.image}
        alt={`${project.name} screenshot`}
        fill
        priority={priority}
        sizes={sizes}
        className={`object-cover ${project.focus ?? "object-top"} transition-transform duration-500 ease-out group-hover:scale-[1.02]`}
      />
    );
  }
  return (
    <div className="absolute inset-0 flex flex-col justify-end gap-1 bg-accent p-6 text-on-accent sm:p-8">
      <ol className="font-mono text-sm sm:text-base">
        {FLOW.map((step, i) => (
          <li key={step} className="flex items-baseline gap-3 py-0.5">
            <span className="opacity-50">{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
    </div>
  );
}
