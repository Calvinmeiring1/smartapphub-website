import Container from "./Container";
import Button from "./Button";
import Badge from "./Badge";
import Reveal from "./Reveal";

export default function CommissionHero() {
  return (
    <div className="relative overflow-hidden pt-40 pb-20 md:pt-48 md:pb-24">
      <div className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_30%,transparent_100%)]" />
      <div className="pointer-events-none absolute left-1/2 top-[-10%] -z-10 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-[var(--color-accent)]/10 blur-[120px]" />

      <Container className="text-center">
        <Reveal trigger="mount" y={16} className="mx-auto max-w-2xl">
          <Badge>Android & iOS development</Badge>

          <h1 className="mt-6 font-display text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl">
            App development in Pretoria.{" "}
            <span className="text-[var(--color-accent)]">Built around your business.</span>
          </h1>

          <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-[var(--color-text-muted)]">
            Work directly with Calvin to build a native Android or iOS app. Based in Pretoria, we work remotely with clients across South Africa, with the essential features your first version needs, from the brief through testing and launch.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              href="#contact"
              variant="primary"
            >
              Discuss your app
            </Button>
            <Button variant="secondary" href="#estimator">Estimate your app cost</Button>
          </div>
          <p className="mt-5 flex flex-wrap justify-center gap-x-6 text-sm text-blue-200"><a className="py-3 underline" href="#case-studies">See how we built Sitters</a><a className="py-3 underline" href="#process">From brief to launch</a></p>
        </Reveal>
      </Container>
    </div>
  );
}
