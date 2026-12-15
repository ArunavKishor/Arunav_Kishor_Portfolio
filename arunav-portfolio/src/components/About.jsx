import SectionHeading from "./SectionHeading";

export default function About() {
  return (
    <section className="border-y border-[#ffffff55] bg-gradient-to-br from-[#5274b8] via-[#668dce] to-[#89c5e8] py-[100px] text-white max-sm:py-16" id="about">
      <div className="mx-auto grid w-[calc(100%-64px)] max-w-[1120px] grid-cols-[.8fr_1.2fr] gap-[100px] max-md:grid-cols-1 max-md:gap-10 max-sm:w-[calc(100%-36px)]">
        <div className="max-md:pt-0">
          <span className="block font-mono text-xs font-semibold leading-none tracking-[.12em] text-[#ff7560]">01 — A LITTLE ABOUT ME</span>
          <div className="mt-[55px] font-serif text-[100px] leading-[.8] text-[#76c0ec] max-md:mt-8">“</div>
          <p className="mt-[14px] font-['Manrope',sans-serif] text-[18px] font-medium leading-[1.65] tracking-[-.4px]">
            Good code solves problems.
            <br />
            Good teaching helps people
            <br />
            solve them independently.
          </p>
        </div>
        <div>
          <SectionHeading
            title={
              <>
                Technology with a<br />
                teaching mindset.
              </>
            }
          />
          <p className="mb-[14px] max-w-[540px] font-['Manrope',sans-serif] text-[18px] font-semibold leading-[1.6] tracking-[-.3px]">
            My work sits at the intersection of software development and
            technical education.
          </p>
          <p className="max-w-[600px] text-[13px] leading-[1.95]">
            I teach Java, Object-Oriented Programming, Data Structures and
            Algorithms, and C/C++ through structured lessons, live coding,
            hands-on exercises, and guided debugging. I also work with the MERN
            stack, REST APIs, and coding and robotics projects — connecting
            concepts learned in the classroom with practical applications.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-[22px] border-t border-[#ffffff35] pt-[23px] max-sm:grid-cols-1">
            <div>
              <span className="mb-2 block font-mono text-[10px] tracking-[.08em] text-[#24365f]">I VALUE</span>
              <strong className="font-['Manrope',sans-serif] text-[13px] leading-[1.7]">
                Clarity, curiosity
                <br />
                and consistent practice
              </strong>
            </div>
            <div>
              <span className="mb-2 block font-mono text-[10px] tracking-[.08em] text-[#24365f]">I ENJOY</span>
              <strong className="font-['Manrope',sans-serif] text-[13px] leading-[1.7]">
                Building things
                <br />
                and explaining how they work
              </strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
