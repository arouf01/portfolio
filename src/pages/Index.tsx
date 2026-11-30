import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProcessSection from "@/components/ProcessSection";
import SkillsSection from "@/components/SkillsSection";
import ServicesSection from "@/components/ServicesSection";
import ProjectsSection from "@/components/ProjectsSection";
import JsonFormatterSection from "@/components/JsonFormatterSection";
import FaqSection from "@/components/FaqSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingWidgets from "@/components/FloatingWidgets";
import Spine from "@/components/flow/Spine";

const Index = () => {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <Spine>
          <AboutSection />
          <ProcessSection />
          <SkillsSection />
          <ServicesSection />
          <ProjectsSection />
          <FaqSection />
          <ContactSection />
        </Spine>
        <JsonFormatterSection />
      </main>
      <Footer />
      <FloatingWidgets />
    </div>
  );
};

export default Index;
