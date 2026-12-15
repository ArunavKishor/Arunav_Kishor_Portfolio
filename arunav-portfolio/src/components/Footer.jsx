export default function Footer() {
  return (
    <footer className="bg-[#24365f] text-[#fff6dc]">
      <div className="mx-auto grid min-h-[76px] w-[calc(100%-64px)] max-w-[1120px] grid-cols-[auto_1fr_auto_auto] items-center gap-6 text-[10px] max-sm:w-[calc(100%-36px)] max-sm:grid-cols-1 max-sm:gap-3 max-sm:py-6">
        <a className="font-['Manrope',sans-serif] text-[27px] font-extrabold tracking-[-2px]" href="#home">
          AK<span>.</span>
        </a>
        <span className="max-sm:order-3">Designed with clarity. Built with purpose.</span>
        <a href="#home" className="font-mono text-[10px] tracking-[.08em] max-sm:order-2">
          BACK TO TOP ↑
        </a>
        <span className="copyright max-sm:order-4">
          © {new Date().getFullYear()} Arunav Kishor
        </span>
      </div>
    </footer>
  );
}
;
