import Icon from "./Icon";
import SectionHeading from "./SectionHeading";
import { projects } from "../data/portfolio";

export default function Projects() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#fffaf0] via-[#fff6dc] to-[#eef2e9] py-[100px] max-sm:py-16" id="projects">
      <div className="pointer-events-none absolute -right-[120px] -top-[170px] h-[360px] w-[360px] rounded-full bg-[#dce4d5]" />
      <div className="relative z-[1] mx-auto w-[calc(100%-64px)] max-w-[920px] max-sm:w-[calc(100%-36px)]">
        <div className="mb-[28px] flex items-end justify-between gap-6 max-sm:items-start">
          <SectionHeading
            eyebrow="03 — SELECTED WORK"
            title="Projects with purpose"
            description="A selection of development and technical education work."
          />
          <span className="shrink-0 font-mono text-[18px] tracking-[-1px] text-[#ff3C00] max-sm:hidden">
            03 <span className="mt-1 block text-[9px] tracking-[.1em] text-[#425b9a]">PROJECTS</span>
          </span>
        </div>
        <div className="space-y-2.5">
          {projects.map((project) => (
            <article className="grid min-h-[190px] grid-cols-[40px_1fr_110px] gap-5 rounded-[10px] border border-[#425b9a55] bg-white px-4 py-7 shadow-[0_8px_20px_#425b9a0d] max-md:grid-cols-[34px_1fr] max-sm:grid-cols-[28px_1fr] max-sm:gap-3 max-sm:min-h-0 max-sm:px-3 max-sm:py-5" key={project.number}>
              <div className="font-mono text-xs text-[#ff3C00]">{project.number}</div>
              <div>
                <span className="font-mono text-[9px] tracking-[.08em] text-[#425b9a]">
                  {project.category}
                </span>
                <h3 className="mt-2 font-['Manrope',sans-serif] text-xl font-semibold tracking-[-.5px] text-[#425b9a] max-sm:text-lg">{project.title}</h3>
                <h4 className="font-['Manrope',sans-serif] text-xs text-[#425b9a]">{project.subtitle}</h4>
                <p className="my-3 max-w-[560px] text-xs leading-[1.75] text-[#425b9a]">{project.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span className="rounded-full bg-[#f3f5f8] px-2.5 py-1.5 text-[10px] text-[#425b9a]" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex flex-col items-end gap-3 text-right max-md:hidden">
                <span className="grid h-11 w-11 place-items-center rounded-lg border border-[#425b9a22] bg-[#fff0f0] text-[#ff3C00]">
                  <Icon
                    name={
                      project.number === "01"
                        ? "layers"
                        : project.number === "02"
                          ? "code"
                          : "book"
                    }
                    size={28}
                  />
                </span>
                <span className="font-mono text-[9px] leading-[1.6] text-[#425b9a]">{project.note}</span>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-6 text-[11px] text-[#425b9a]">
          Project links are intentionally omitted until repository or live-demo
          URLs are confirmed.
        </div>
      </div>
    </section>
  );
}
