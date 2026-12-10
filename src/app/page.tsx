import CaseStudies from "@/components/CaseStudies";
import EngineeringFAQ from "@/components/EngineeringFAQ";
import FooterSection from "@/components/Footer";
import Hero from "@/components/Hero";
import SkillsSection from "@/components/Skills";
import StructuredData from "@/components/StructuredData";
import { WorkTimeline } from "@/components/WorkTimeline";

export default function Home() {
  return (
    <>
      <StructuredData />
      <main>
        <section id="home">
          <Hero />
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <WorkTimeline />
        </section>

        <section id="skills" aria-labelledby="skills-heading">
          <SkillsSection />
        </section>

        <CaseStudies />

        <EngineeringFAQ />

        <section id="contact" aria-label="Contact and footer">
          <FooterSection />
        </section>
      </main>
    </>
  );
}
