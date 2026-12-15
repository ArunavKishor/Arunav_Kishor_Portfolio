export default function SectionHeading({ eyebrow, title, description, className = "", eyebrowClassName = "" }) {
  return (
    <div className={className}>
      {eyebrow && <span className={`mb-[14px] block font-mono text-xs font-semibold leading-none tracking-[.12em] text-[#ff3C00] ${eyebrowClassName}`}>{eyebrow}</span>}
      <h2 className="font-display text-[clamp(30px,3.4vw,42px)] font-semibold leading-[1.2] tracking-[-1.7px] text-[#24365f]">{title}</h2>
      {description && <p className="mt-[15px] max-w-[440px] text-[13px] leading-[1.8] text-[#425b9a]">{description}</p>}
    </div>
  );
}
