import { useState } from "react";
import Icon from "./Icon";

export default function Hero() {
  const [photoMissing, setPhotoMissing] = useState(false);
  const photoPath = "/assets/arunav-profile.jpg";
  return (
    <section
      className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#5278c4] via-[#6896db] to-[#7bcaf1] px-0 pb-[26px] pt-[120px] text-white max-lg:pt-24 max-sm:pt-24"
      id="home"
    >
      <div className="pointer-events-none absolute -left-[180px] -top-[180px] h-[620px] w-[620px] rounded-full bg-[#9bdcff33]" />
      <div className="pointer-events-none absolute -bottom-[330px] -right-[180px] h-[620px] w-[620px] rounded-full bg-[#5278c455]" />
      <div className="relative z-[1] mx-auto grid min-h-[520px] w-[calc(100%-64px)] max-w-[1120px] grid-cols-[1.12fr_.88fr] items-center gap-[76px] max-lg:grid-cols-1 max-lg:gap-10 max-sm:w-[calc(100%-36px)]">
        <div>
          <div className="flex items-center gap-2.5 font-mono text-xs tracking-[.08em]">
            <span className="h-px w-6 bg-[#ff95a5]" /> DEVELOPER{" "}
            <span className="text-[#ff3C00]">/</span> PROGRAMMING INSTRUCTOR
          </div>
          <h1 className="my-[25px] max-w-[560px] font-['Manrope',sans-serif] text-[clamp(48px,5.2vw,70px)] font-bold leading-[1.08] tracking-[-3.5px] max-sm:text-[44px]">
            Building software.
            <br />
            <span className="font-medium text-[#fff6dc]">
              Teaching problem-solving.
            </span>
          </h1>
          <p className="max-w-[520px] text-[14px] leading-[1.8] text-white/90">
            I'm <strong>Arunav Kishor</strong> — a programming instructor and
            full-stack developer who enjoys turning complex ideas into practical
            learning experiences and useful digital products.
          </p>
          <div className="mt-[29px] flex flex-wrap gap-3">
            <a
              className="inline-flex h-[48px] w-[160px] items-center justify-center gap-2.5 rounded-full bg-[#ff6240] text-xs font-semibold transition-transform hover:-translate-y-0.5 hover:bg-[#e94d2f]"
              href="#projects"
            >
              Explore my work <Icon name="arrow" size={16} />
            </a>
            <a
              className="inline-flex h-[48px] w-[170px] items-center justify-center gap-2.5 rounded-full bg-[#ff6240] text-xs font-semibold transition-transform hover:-translate-y-0.5 hover:bg-[#e94d2f]"
              href="/assets/Arunav-Kishor-Resume.pdf"
              download
            >
              Download resume <Icon name="download" size={16} />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-x-[22px] gap-y-3 text-white/90">
            <a
              className="flex items-center gap-1.5"
              href="https://github.com/ArunavKishor"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="github" /> GitHub <Icon name="arrow" size={12} />
            </a>
            <a
              className="flex items-center gap-1.5"
              href="https://www.linkedin.com/in/arunavkishor/"
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="linkedin" /> LinkedIn <Icon name="arrow" size={12} />
            </a>
            <a
              className="flex items-center gap-1.5"
              href="mailto:arunavkishor@gmail.com"
            >
              <Icon name="mail" /> Email <Icon name="arrow" size={12} />
            </a>
          </div>
        </div>
        <div className="relative w-full max-w-[390px] justify-self-end pb-5 pr-[13px] max-lg:justify-self-center max-sm:max-w-[330px]">
          <div className="relative aspect-square w-full overflow-hidden rounded-lg border-[8px] border-[#fff6dc] bg-[#fff6dc]">
            {!photoMissing ? (
              <img
                className="block h-full w-full object-cover"
                src={"/assets/arunav-profile.jpg"}
                alt="Arunav Kishor"
                onError={() => setPhotoMissing(true)}
              />
            ) : (
              <div className="flex h-full flex-col items-center justify-center bg-gradient-to-br from-[#76c0ec] to-[#425b9a] text-[#fff6dc]">
                <span className="font-['Manrope',sans-serif] text-[92px] font-semibold tracking-[-8px]">
                  AK
                </span>
                <span className="mt-2.5 font-mono text-[10px] tracking-[.15em]">
                  PROFILE PHOTO
                </span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 flex gap-2 bg-[#425b9a] px-[15px] py-[13px] font-mono text-[10px] tracking-[.08em]">
              BHOPAL, INDIA <span>·</span> 2026
            </div>
          </div>
          <div className="absolute left-[-45px] top-[45px] flex min-w-[155px] items-center gap-[11px] rounded-lg border border-[#ffffff55] bg-[#fff6dc] px-[15px] py-3 text-[#24365f] shadow-[0_8px_30px_#24365f33] max-sm:left-[-15px]">
            <span className="-translate-x-1 grid h-[34px] w-[34px] place-items-center rounded-[3px] bg-[#5278c4] text-[#fff6dc]">
              <Icon name="code" size={17} />
            </span>
            <span>
              <span>
                <strong className="block font-['Manrope',sans-serif] text-xs">
                  Build
                </strong>
                <small className="mt-0.5 block text-[10px] text-[#61729b]">
                  Web & software
                </small>
              </span>
            </span>
          </div>
          <div className="absolute bottom-[72px] right-[-28px] flex min-w-[155px] items-center gap-[11px] rounded-lg border border-[#ffffff55] bg-[#fff6dc] px-[15px] py-3 text-[#24365f] shadow-[0_8px_30px_#24365f33] max-sm:right-[-15px]">
            <span className="-translate-x-1 grid h-[34px] w-[34px] place-items-center rounded-[3px] bg-[#ff95a5] text-[#5278c4]">
              <Icon name="book" size={17} />
            </span>
            <span>
              <span>
                <strong className="block font-['Manrope',sans-serif] text-xs">
                  Teach
                </strong>
                <small className="mt-0.5 block text-[10px] text-[#61729b]">
                  Learn by doing
                </small>
              </span>
            </span>
          </div>
          <div className="flex justify-between pt-[13px] font-mono text-xs tracking-[.08em] text-[#fff6dc]">
            <br />
            <span>CURIOUS BY NATURE</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-[67px] flex w-[calc(100%-64px)] max-w-[1120px] items-center gap-4 border-t border-[#ffffff55] pt-[18px] font-mono text-xs tracking-[.08em] max-sm:mt-12 max-sm:w-[calc(100%-36px)] max-sm:flex-wrap max-sm:gap-3">
        <span>FOCUS AREAS</span>
        <div className="flex flex-wrap items-center gap-x-[13px] gap-y-2 font-sans text-xs tracking-normal">
          <span>Java & DSA</span>
          <i className="h-[3px] w-[3px] rounded-full bg-[#ff95a5]" />{" "}
          <span>Full-Stack Development</span>
          <i className="h-[3px] w-[3px] rounded-full bg-[#ff95a5]" />{" "}
          <span>Coding & Robotics</span>
        </div>
        <a
          href="#about"
          className="ml-auto flex items-center gap-2.5 whitespace-nowrap max-sm:ml-0"
        >
          SCROLL TO EXPLORE <span>↓</span>
        </a>
      </div>
    </section>
  );
}
