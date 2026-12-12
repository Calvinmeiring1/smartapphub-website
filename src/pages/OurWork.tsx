import SEO from "../components/SEO";
import Container from "../components/Container";
import SelectedWork from "../components/SelectedWork";
import Button from "../components/Button";

export default function OurWork() {
  return (
    <>
      <SEO title="App, website and design portfolio | SmartAppHub" description="Explore the Sitters booking flow, the SmartAppHub website and Dominique’s coordinated wedding stationery. See the brief, design choices and finished work." />
      <Container className="pt-32 pb-10">
        <p className="text-sm font-medium text-blue-200">SmartAppHub · Pretoria</p>
        <h1 className="mt-4 font-display text-5xl font-semibold">Our work</h1>
        <p className="mt-4 max-w-xl text-lg text-[var(--color-text-muted)]">Explore the screens, layouts and artwork behind three projects from our studio.</p>
      </Container>
      <SelectedWork detailed />
      <Container className="py-14">
        <h2 className="mb-5 text-2xl font-semibold">Have a similar project in mind?</h2>
        <Button href="/contact">Discuss your project</Button>
      </Container>
    </>
  );
}
