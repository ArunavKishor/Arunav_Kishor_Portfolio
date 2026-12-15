import SectionHeading from "./SectionHeading";
import { experience } from "../data/portfolio";

export default function Experience() {
  return (
    <section className="bg-gradient-to-br from-[#9bdcff] via-[#78a8e5] to-[#5f82c5] py-[100px] text-white max-sm:py-16" id="experience">
      <div className="mx-auto grid w-[calc(100%-64px)] max-w-[1120px] grid-cols-[.8fr_1.2fr] gap-[100px] max-md:grid-cols-1 max-md:gap-10 max-sm:w-[calc(100%-36px)]">
        <div>
          <SectionHeading
            eyebrow="04 — EXPERIENCE"
            eyebrowClassName="text-[#ff7560]"
            title={
              <>
                Work that
                <br />
                keeps me learning.
              </>
            }
          />
          <p className="mt-[15px] max-w-[440px] text-[13px] leading-[1.8]">
            Teaching reinforces fundamentals. Building software brings those
            fundamentals into practice.
          </p>
        </div>
        <div>
          {experience.map((item, i) => (
            <article className="mb-3 grid grid-cols-[42px_1fr] gap-5 border-b border-[#ffffff55] pb-7 max-sm:grid-cols-[32px_1fr] max-sm:gap-3" key={item.role}>
              <div className="grid h-8 w-8 place-items-center border-4 border-[#fff6dc] bg-[#ff3C00] text-xs">
                <span>{i + 1}</span>
              </div>
              <div>
                <div className="flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start max-sm:gap-1">
                  <span className="font-mono text-[10px] tracking-[.08em]">{item.type}</span>
                  <span className="font-mono text-[10px] tracking-[.08em]">{item.date}</span>
                </div>
                <h3 className="mt-2 font-['Manrope',sans-serif] text-xl font-semibold">{item.role}</h3>
                <h4 className="text-sm">{item.org}</h4>
                <ul className="mt-3 list-disc space-y-1 pl-4 text-[13px] leading-[1.7]">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
