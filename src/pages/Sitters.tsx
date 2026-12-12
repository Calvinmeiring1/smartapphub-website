import { useState } from "react";
import SEO from "../components/SEO";
import SittersScreens from "../components/SittersScreens";
import SittersFilm from "../components/SittersFilm";
import SittersBackground from "../components/SittersBackground";
import Hero from "../components/Hero";
import Stats from "../components/Stats";
import Features from "../components/Features";
import HowItWorks from "../components/HowItWorks";
import Countries from "../components/Countries";
import FAQ from "../components/FAQ";
import DownloadCTA from "../components/DownloadCTA";
import StructuredData from "../components/StructuredData";
import Testimonials from "../components/Testimonials";
import SafetyTrust from "../components/SafetyTrust";
import SittersPayments from "../components/SittersPayments";

const sittersSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Sitters",
  "operatingSystem": "Android, iOS",
  "applicationCategory": "LifestyleApplication",
  "description": "Trusted pet & house sitting marketplace. Compare sitter profiles, book securely, and keep your pets comfortable at home while you're away.",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
};

export default function Sitters() {
  const [catsActive, setCatsActive] = useState(false);
  return (
    <div className="relative isolate">
      <SittersBackground catsActive={catsActive} setCatsActive={setCatsActive} />
      <SEO
        title="Find a pet sitter near you | Sitters | SmartAppHub"
        description="Find pet and house sitters with Sitters for iPhone and Android in South Africa, the US, UK, Canada and Australia. Browse profiles, chat and book care."
        canonical="https://smartapphub.co.za/sitters"
        appleAppId="6813810656"
      />
      <StructuredData data={sittersSchema} />
      <Hero hideLunaStory={catsActive} />
      <HowItWorks />
      <Stats />
      <div className={catsActive ? "invisible" : undefined} inert={catsActive}>
        <SittersFilm />
      </div>
      <Features />
      <SittersScreens />
      <SafetyTrust />
      <SittersPayments />
      <Countries />
      <Testimonials />
      <FAQ />
      <DownloadCTA />
    </div>
  );
}
