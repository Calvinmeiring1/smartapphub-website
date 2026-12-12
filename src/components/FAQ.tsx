import { useState } from "react";
import { ChevronDown } from "lucide-react";
import Container from "./Container";
import Section from "./Section";

const faqs = [
  { question: "Can I check availability before I book?", answer: "Enter your dates and pet type in the app to compare local sitters. Availability varies by area and dates. Review the price before confirming." },
  {
    question: "How do I become a sitter?",
    answer:
      "Download Sitters, create a sitter profile and follow the identity verification steps in the app.",
  },
  {
    question: "How are payments handled?",
    answer:
      "Current booking payments use PayFast. After care and owner confirmation, eligible earnings become available for a sitter payout request, reconciled by an administrator. Paystack direct split settlement is planned but not yet enabled. See the payment details on this page and our terms for the distinction.",
  },
  {
    question: "What does identity verification cover?",
    answer:
      "Sitters reviews a government-issued identity document and a selfie to check identity. This does not assess pet care skills. Read reviews and discuss your pet’s routine before booking.",
  },
  {
    question: "Can I book overnight stays?",
    answer:
      "Yes, you can book anything from a single walk to a multi-day overnight stay directly in the app, with clear pricing up front.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <Section id="faq">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">Frequently asked questions</h2>
        </div>

        <div className="mx-auto mt-12 max-w-2xl divide-y divide-[var(--color-border)] rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-surface)]/50">
          {faqs.map((faq, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={faq.question} className="px-6">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-medium text-white">{faq.question}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-[var(--color-text-muted)] transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                <div
                  aria-hidden={!isOpen}
                  className={`grid overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr] pb-5 opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="overflow-hidden text-sm leading-relaxed text-[var(--color-text-muted)]">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
