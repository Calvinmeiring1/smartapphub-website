import { Link } from "react-router-dom";
import Container from "./Container";
import Section from "./Section";
import { sittersPayments } from "../data/sittersPayments";

export default function SittersPayments() {
  return (
    <Section id="payments">
      <Container className="max-w-3xl">
        <h2 className="font-display text-3xl font-semibold text-white">Booking payments and sitter settlement</h2>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-[var(--color-text-muted)]">
          <div><h3 className="font-display text-lg font-semibold text-white">Current payments</h3><p className="mt-2">{sittersPayments.current}</p></div>
          <details className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
            <summary className="cursor-pointer font-semibold text-white">Proposed Paystack settlement · Not yet enabled</summary>
            <p className="mt-3">{sittersPayments.proposed}</p>
            <p className="mt-3">{sittersPayments.scope}</p>
            <p className="mt-3">{sittersPayments.subscriptions}</p>
            <p className="mt-3">{sittersPayments.refunds}</p>
          </details>
          <p>For cancellation windows and payment details, read our <Link to="/terms#section-5" className="text-[var(--color-accent)] underline">Terms of Service</Link>. For booking or refund support, email <a href="mailto:smartapphubdev@gmail.com" className="break-all text-[var(--color-accent)] underline">smartapphubdev@gmail.com</a> with your booking reference.</p>
        </div>
      </Container>
    </Section>
  );
}
