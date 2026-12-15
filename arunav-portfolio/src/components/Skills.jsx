import Icon from "./Icon";
import SectionHeading from "./SectionHeading";
import { skills } from "../data/portfolio";

export default function Skills() {
  return (
    <section className="bg-gradient-to-br from-[#f3f8ff] via-[#eaf3ff] to-[#dcecff] py-[100px] max-sm:py-16" id="skills">
      <div className="mx-auto w-[calc(100%-64px)] max-w-[1120px] max-sm:w-[calc(100%-36px)]">
        <SectionHeading
          eyebrow="02 — TOOLKIT"
          title="Skills & technologies"
          description="A practical toolkit across programming, web development, and physical computing."
        />
        <div className="grid grid-cols-4 gap-[14px] max-lg:grid-cols-2 max-sm:grid-cols-1">
          {skills.map((group, i) => (
            <article className="min-h-[190px] rounded-[14px] bg-white px-5 pb-[25px] pt-[23px] shadow-[0_10px_24px_#425b9a16]" key={group.title}>
              <div className="mb-[27px] flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#425b9a]">0{i + 1}</span>
                <span className="grid place-items-center text-[#ff3C00]">
                  <Icon
                    name={
                      i === 0
                        ? "code"
                        : i === 1
                          ? "layers"
                          : i === 2
                            ? "book"
                            : "pin"
                    }
                    size={19}
                  />
                </span>
              </div>
              <h3 className="mb-[17px] font-['Manrope',sans-serif] text-base font-semibold tracking-[-.4px] text-[#425b9a]">{group.title}</h3>
              <div className="flex flex-wrap gap-[7px]">
                {group.items.map((item) => (
                  <span className="rounded-full bg-[#eaf3ff] px-2 py-1.5 text-[10px] text-[#425b9a]" key={item}>
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
        <p className="mt-[23px] flex items-center gap-[9px] text-[11px] text-[#425b9a]">
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#425b9a] shadow-[0_0_0_3px_#425b9a22]" /> Skills listed reflect technologies
          I've studied, taught, or used in projects; depth varies by technology.
        </p>
      </div>
    </section>
  );
}
