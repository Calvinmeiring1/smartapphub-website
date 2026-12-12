import { ShieldCheck, Lock, UserCheck, Heart } from "lucide-react";
import Container from "./Container";
import Section from "./Section";
import Card from "./Card";
import Reveal from "./Reveal";

const safetyPoints = [
  {
    icon: UserCheck,
    title: "ID Verification",
    description: "Sitters reviews a government-issued identity document and a selfie to check the sitter’s identity."
  },
  {
    icon: Lock,
    title: "Secure Payments",
    description: "Current booking payments use PayFast. Our proposed Paystack direct split settlement is not yet enabled. Read the payment details below for the current payout process and planned change."
  },
  {
    icon: ShieldCheck,
    title: "Owner reviews",
    description: "Read feedback from owners and ask about experience with pets like yours."
  },
  {
    icon: Heart,
    title: "Support & Safety",
    description: "Contact Sitters Support if you have concerns about a profile or booking."
  }
];

export default function SafetyTrust() {
  return (
    <Section id="safety" className="border-t border-[var(--color-border)] bg-[var(--color-bg)]/50">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
            Safety is our top priority
          </h2>
          <p className="mt-4 text-[var(--color-text-muted)]">
            Check the sitter’s experience, discuss care needs and agree on updates before you book.
          </p>
        </div>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {safetyPoints.map((point, i) => (
            <Reveal key={point.title} delay={i * 0.1}>
              <Card hover className="h-full border-dashed border-white/5 bg-transparent hover:border-white/20">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-accent)]">
                  <point.icon size={24} />
                </div>
                <h3 className="mt-6 font-display text-lg font-semibold text-white">{point.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {point.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>

        <div className="mt-16 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-accent-soft)]/5 p-8 text-center sm:p-12">
           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-accent-soft)] text-[var(--color-accent)] mb-6">
             <ShieldCheck size={32} />
           </div>
           <h3 className="font-display text-xl font-semibold text-white">Trust is earned, not given</h3>
           <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[var(--color-text-muted)]">
             We understand that your pets are family and your home is your sanctuary. That's why we don't just provide a platform; we provide a community built on accountability and transparency.
           </p>
        </div>
      </Container>
    </Section>
  );
}
