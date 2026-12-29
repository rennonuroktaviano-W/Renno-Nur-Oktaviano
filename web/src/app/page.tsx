import { ContactIntentProvider } from "@/components/contact/contact-intent";
import { Clients } from "@/components/sections/clients";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Flock } from "@/components/sections/flock";
import { Footer } from "@/components/sections/footer";
import { Hero } from "@/components/sections/hero";
import { Hiring } from "@/components/sections/hiring";
import { Skills } from "@/components/sections/skills";
import { Steps } from "@/components/sections/steps";
import { Ticker } from "@/components/sections/ticker";
import { Work } from "@/components/sections/work";

export default function HomePage() {
  return (
    <ContactIntentProvider>
      <main>
        <Hero />
        <Ticker />
        <Work />
        <Flock words={["Listen", "Design", "Deliver"]} />
        <Skills />
        <Clients />
        <Steps />
        <Experience />
        <Hiring />
        <Contact />
      </main>
      <Footer />
    </ContactIntentProvider>
  );
}
