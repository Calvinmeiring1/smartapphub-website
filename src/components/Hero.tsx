import { PawPrint, ArrowRight, Play } from "lucide-react";
import Container from "./Container";
import Button from "./Button";
import PhoneMockup from "./PhoneMockup";

export default function Hero({ hideLunaStory }: { hideLunaStory: boolean }) {
  return (
    <div className="relative overflow-hidden pb-20 md:pt-48 md:pb-28">
      {/* Background atmosphere */}
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_30%,transparent_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/10 blur-[120px]" />

      <div className="pointer-events-none absolute inset-x-0 top-0 h-svh bg-linear-to-b from-transparent via-black/40 via-45% to-transparent md:hidden" />

      <Container className="grid items-center md:grid-cols-2 md:gap-8">
        <div className="relative flex min-h-svh flex-col justify-center pt-20 pb-24 md:block md:min-h-0 md:py-0">
          <p className="flex items-center gap-2 text-sm font-medium text-blue-100">
            <PawPrint size={18} aria-hidden="true" />
            Sitters for iPhone &amp; Android
          </p>

          <h1 className="mt-5 font-display text-[clamp(2rem,10.6vw,3rem)] md:text-[clamp(2.5rem,5vw,3rem)] font-semibold leading-[1.06] tracking-tight text-white lg:text-6xl">
            Find a pet sitter{" "}
            <span className="block text-[#91adff]">near you</span>
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-white/90">
            Compare sitter profiles and book care at home. Free to join as a pet owner.
          </p>

          <Button
            href="#download"
            icon={<ArrowRight size={18} aria-hidden="true" />}
            className="mt-7 min-h-14 w-full bg-[#395de0]! text-base! hover:brightness-105! md:w-auto"
          >
            Download Sitters
          </Button>

          <div className="mt-3 flex flex-wrap items-center gap-x-6 text-sm font-medium text-white/85">
            <a href="#how-it-works" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-white">
              How it works
            </a>
            <a
              href="#sitters-film"
              inert={hideLunaStory}
              className={`inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline ${hideLunaStory ? "invisible" : ""}`}
            >
              <Play size={14} aria-hidden="true" /> Watch Luna’s story
            </a>
          </div>
        </div>

        <div className="lg:translate-x-16 xl:translate-x-28">
          <PhoneMockup />
        </div>
      </Container>
    </div>
  );
}
