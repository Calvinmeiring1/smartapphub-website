import { Search, ListChecks, CalendarCheck, Sofa } from "lucide-react";
import Container from "./Container";
import Section from "./Section";

const steps = [
  { icon: Search, title: "Search", description: "Choose a service, your dates and your pet type in the app. Availability depends on your area." },
  { icon: ListChecks, title: "Choose", description: "Read profiles and ratings. Message a sitter about feeding times, walks or overnight care." },
  { icon: CalendarCheck, title: "Book", description: "Review the price and cancellation terms, then confirm and pay in the app." },
  { icon: Sofa, title: "Relax", description: "Stay in touch with messages and photo updates while you’re away." },
];

export default function HowItWorks() {
  return (
    <Section id="how-it-works" className="border-y border-[var(--color-border)]">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">How Sitters works</h2>
          <p className="mt-4 text-[var(--color-text-muted)]">Free to join as an owner. Check the price and what’s included before you book.</p>
        </div>

        <div className="relative mt-8">
          <div className="grid gap-6 md:grid-cols-4">
            {steps.map((step) => (
              <div
                key={step.title}
                className="grid grid-cols-[3rem_1fr] gap-x-4 md:block"
              >
                <div className="row-span-2 flex h-12 w-12 items-center justify-center rounded-full border border-[var(--color-accent)]/30 bg-[var(--color-bg)] text-[var(--color-accent)]">
                  <step.icon size={20} />
                </div>
                <h3 className="md:mt-4 font-display text-base font-semibold text-white">{step.title}</h3>
                <p className="mt-1.5 text-sm text-[var(--color-text-muted)]">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
        <nav aria-label="Before booking" className="mt-8 flex flex-wrap justify-center gap-x-6 text-sm font-medium text-blue-100">
          <a className="py-3 underline" href="#app-screens">See the booking screens</a>
          <a className="py-3 underline" href="#safety">How verification works</a>
          <a className="py-3 underline" href="#payments">Payments and refunds</a>
          <a className="py-3 underline" href="#download">Get the app</a>
        </nav>
      </Container>
    </Section>
  );
}
