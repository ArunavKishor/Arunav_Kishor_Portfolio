import { useState } from "react";
import Icon from "./Icon";

const links = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["Education", "#education"],
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);
  return (
    <header className="absolute inset-x-0 top-0 z-20 flex h-[76px] items-center text-white">
      <div className="mx-auto flex w-[calc(100%-64px)] max-w-[1120px] items-center justify-between max-sm:w-[calc(100%-36px)]">
          <a
            className="font-['Manrope',sans-serif] text-[27px] font-extrabold tracking-[-2px]"
            href="#home"
            aria-label="Arunav Kishor home"
            onClick={closeMenu}
          >
            AK<span className="text-[#ff3C00]">.</span>
          </a>
          <button
            className="border-0 bg-transparent text-white sm:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            <Icon name={menuOpen ? "close" : "menu"} size={21} />
          </button>
          <nav
            className={`${menuOpen ? "flex" : "hidden"} absolute right-0 top-[64px] flex-col gap-4 rounded-lg bg-[#425b9a] p-5 text-sm shadow-lg sm:static sm:flex sm:flex-row sm:items-center sm:gap-[29px] sm:bg-transparent sm:p-0 sm:shadow-none`}
            aria-label="Main navigation"
          >
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={closeMenu}>
                {label}
              </a>
            ))}
            <a className="relative flex items-center justify-center rounded-full bg-[#ff6240] px-[15px] py-[11px] pr-9 font-semibold" href="#contact" onClick={closeMenu}>
              Contact <span className="absolute right-[15px]"><Icon name="arrow" size={14} /></span>
            </a>
          </nav>
        </div>
    </header>
  );
}
