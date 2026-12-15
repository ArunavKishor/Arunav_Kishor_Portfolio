import Icon from "./Icon";

const contacts = [
  ["mail", "EMAIL", "arunavkishor@gmail.com", "mailto:arunavkishor@gmail.com"],
  ["phone", "PHONE", "+91 88396 38938", "tel:+918839638938"],
  [
    "github",
    "GITHUB",
    "github.com/ArunavKishor",
    "https://github.com/ArunavKishor",
  ],
  [
    "linkedin",
    "LINKEDIN",
    "linkedin.com/in/arunavkishor",
    "https://www.linkedin.com/in/arunavkishor/",
  ],
];

export default function Contact() {
  return (
    <section className="relative flex min-h-[560px] items-center bg-gradient-to-br from-[#fffaf0] via-[#fff6dc] to-[#e7f1e8] py-[100px] text-[#24365f] max-sm:min-h-0 max-sm:py-16" id="contact">
      <div className="mx-auto grid w-[calc(100%-64px)] max-w-[1120px] grid-cols-2 items-center gap-[90px] max-md:grid-cols-1 max-md:gap-9 max-sm:w-[calc(100%-36px)]">
        <div>
          <span className="font-mono text-xs font-semibold leading-none tracking-[.12em] text-[#ff3C00]">06 — GET IN TOUCH</span>
          <h2 className="my-4 mb-6 font-['Manrope',sans-serif] text-[clamp(38px,4.5vw,60px)] font-bold leading-[1.12] tracking-[-2.5px]">
            Have an idea
            <br />
            or an opportunity?
          </h2>
          <p className="max-w-[450px] text-sm leading-[1.8] text-[#425b9a]">
            I'm happy to connect about developer roles, programming instruction,
            or practical technology projects.
          </p>
        </div>
        <div className="grid gap-2.5">
          {contacts.map(([icon, label, text, href]) => (
            <a
              href={href}
              target={
                icon === "github" || icon === "linkedin" ? "_blank" : undefined
              }
              rel={
                icon === "github" || icon === "linkedin"
                  ? "noreferrer"
                  : undefined
              }
              className="grid min-h-[82px] grid-cols-[45px_1fr_18px] items-center gap-[18px] rounded-[14px] bg-white py-3.5 pr-[18px] text-[#425b9a] shadow-[0_10px_24px_#425b9a16]"
              key={label}
            >
              <span className="ml-2 grid h-[52px] w-[45px] place-items-center rounded-[6px] bg-[#ff95a5]">
                <Icon name={icon} size={19} />
              </span>
              <span>
                <small className="mb-0.5 block font-mono text-[10px] leading-none tracking-[.08em] text-[#ff3C00]">{label}</small>
                <strong className="break-all text-sm text-[#425b9a]">{text}</strong>
              </span>
              <Icon name="arrow" size={17} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
;
