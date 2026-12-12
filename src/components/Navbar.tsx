import { useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import Container from "./Container";
import Button from "./Button";


const services = [
  ["/commission", "App development"], ["/website-development", "Websites"], ["/graphic-design", "Graphic design"],
];
const pages = [
  ["/our-work", "Our work"], ["/#about", "About"], ["/buy-mini-app", "Mini apps"],
  ["/sitters", "Sitters"], ["/blog", "Blog"], ["/contact", "Contact"],
];
const development = [["#services", "Services"], ["#process", "How it works"], ["#contact", "Get in touch"]];
const sections: Record<string, string[][]> = {
  "/commission": [...development, ["#case-studies", "Case study"], ["#estimator", "Estimate a build"]],
  "/website-development": [...development, ["#starter-website", "Build estimates"]],
  "/graphic-design": [["#business-design", "Business design"], ["#portfolio", "Portfolio"], ["#packages", "Packages"], ["#contact", "Get in touch"]],
  "/sitters": [["#how-it-works", "How it works"], ["#features", "Features"], ["#safety", "Safety"], ["#faq", "FAQ"], ["#download", "Download App"]],
};

export default function Navbar() {
  const { pathname, hash } = useLocation();
  const header = useRef<HTMLElement>(null);
  const local = sections[pathname];
  function close() {
    header.current?.querySelectorAll("details[open]").forEach(item => item.removeAttribute("open"));
  }
  useEffect(close, [pathname, hash]);
  useEffect(() => {
    function outside(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      header.current?.querySelector<HTMLElement>("details[open] summary")?.focus();
      close();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  function links(items: string[][]) {
    return items.map(([to, label]) => (
      <Link key={to} to={to} onClick={close} aria-current={to === (pathname + hash) ? "page" : undefined}
        className="flex min-h-11 items-center text-sm font-medium text-slate-200 hover:text-white aria-[current=page]:text-[var(--color-accent)]">
        {label}
      </Link>
    ));
  }
  function group(title: string, items: string[][]) {
    return <details name="site-navigation" className="relative group" onBlur={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false;
    }}>
      <summary className="flex min-h-11 cursor-pointer items-center gap-1 text-sm font-medium text-slate-200">
        {title}<ChevronDown size={14} className="group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="absolute left-0 top-full w-52 rounded-xl border border-white/15 bg-[#161922] px-5 py-2 shadow-xl">
        {links(items)}
      </div>
    </details>;
  }
  return (
    <header ref={header} className="fixed top-0 z-50 w-full border-b border-white/10 bg-[var(--color-bg)] xl:bg-[var(--color-bg)]/95 xl:backdrop-blur-xl">
      <Container className="flex h-18 items-center justify-between gap-4">
        <Link to="/" onClick={close} className="flex items-center gap-2 font-display text-base min-[360px]:text-lg font-semibold">
          <img src="/logo-icon.png" alt="" className="size-8 min-[360px]:size-10" />SmartAppHub
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-5 xl:flex">
          {links([["/", "Home"]])}
          {group("Services", services)}
          {links(pages)}
          {local && group("On this page", local)}
        </nav>
        <div className="hidden xl:block">
          {pathname === "/sitters" ? <Button href="#download">Download App</Button>
            : <Button href={local ? "#contact" : "/contact"}>Discuss your project</Button>}
        </div>
      </Container>
      <details className="group xl:hidden">
        <summary aria-label="Toggle menu" aria-controls="mobile-menu" className="absolute right-4 top-3 flex size-12 cursor-pointer items-center justify-center">
          <Menu className="group-open:hidden" /><X className="hidden group-open:block" />
        </summary>
        <nav id="mobile-menu" aria-label="Mobile navigation" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-white/10">
          <Container className="py-4">
            {local && <div className="mb-3 flex flex-wrap gap-x-5 border-b border-white/15 pb-3">{links(local)}</div>}
            {links([["/", "Home"], ...services, ...pages])}
          </Container>
        </nav>
      </details>
    </header>
  );
}
