import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function MouseSpotlight() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable spotlight on devices with a mouse
    const isMouseDevice = window.matchMedia("(pointer: fine)").matches;
    if (!isMouseDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 opacity-40 transition-opacity duration-500"
      style={{
        background: `radial-gradient(600px at ${mousePos.x}px ${mousePos.y}px, rgba(91, 127, 255, 0.08), transparent 80%)`,
      }}
    />
  );
}

function CanonicalLink() {
  const { pathname } = useLocation();

  useEffect(() => {
    if (typeof window === "undefined") return;
    const canonicalUrl = `https://smartapphub.co.za${pathname === "/" ? "" : pathname}`;
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;

    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", "canonical");
      document.head.appendChild(link);
    }

    link.setAttribute("href", canonicalUrl);
  }, [pathname]);

  return null;
}

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col">
      <CanonicalLink />
      <MouseSpotlight />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:z-[60] focus:bg-black focus:p-4">Skip to content</a>
      <Navbar />
      <main id="main" tabIndex={-1} className="min-w-0 flex-1">{children}</main>
      <Footer />
    </div>
  );
}
