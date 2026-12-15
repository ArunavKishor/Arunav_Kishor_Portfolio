import SectionHeading from "./SectionHeading";
import { education } from "../data/portfolio";

export default function Education() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#5f82c5] via-[#729bdc] to-[#9bdcff] py-[100px] text-white max-sm:py-16" id="education">
      <div className="pointer-events-none absolute -right-[120px] -top-[170px] h-[420px] w-[420px] rounded-full bg-[#c4ecff55]" />
      <div className="relative z-[1] mx-auto w-[calc(100%-64px)] max-w-[1000px] max-sm:w-[calc(100%-36px)]">
        <SectionHeading
          eyebrow="05 — EDUCATION"
          eyebrowClassName="text-[#ff7560]"
          title="Learning, step by step."
          description="Academic background as provided."
        />
        <div className="mt-9">
          {education.map((item) => (
            <article className="mb-3 grid min-h-[82px] grid-cols-[110px_1fr_auto] items-center gap-5 rounded-[14px] border border-[#ffffff35] bg-[#ffffff12] px-5 py-5 max-sm:grid-cols-1 max-sm:gap-2" key={item.year}>
              <div className="font-mono text-xs tracking-[.08em] text-[#ff3C00]">{item.year}</div>
              <div>
                <h3 className="font-['Manrope',sans-serif] text-base font-semibold text-white">{item.degree}</h3>
                <p className="text-xs text-white">{item.school}</p>
              </div>
              <div className="font-mono text-xs tracking-[.08em] text-[#ff3C00]">{item.result}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
