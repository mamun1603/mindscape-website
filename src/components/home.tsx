import { useRef } from "react";
import Navbar from "./Navbar";
import VideoHero from "./VideoHero";
import ServiceTiers from "./ServiceTiers";
import Portfolio from "./Portfolio";
import IndustryShowcase from "./IndustryShowcase";
import HowItWorks from "./HowItWorks";
import ContactForm from "./ContactForm";
import Footer from "./Footer";
import { Toaster } from "./ui/toaster";

function Home() {
  const contactRef = useRef<HTMLDivElement>(null);

  const scrollToContact = () => {
    const element = document.querySelector("#contact");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <VideoHero onCTAClick={scrollToContact} />
      <ServiceTiers onSelectPlan={scrollToContact} />
      <Portfolio onViewProject={scrollToContact} />
      <IndustryShowcase onViewCaseStudy={scrollToContact} />
      <HowItWorks />
      <div ref={contactRef}>
        <ContactForm />
      </div>
      <Footer />
      <Toaster />
    </div>
  );
}

export default Home;