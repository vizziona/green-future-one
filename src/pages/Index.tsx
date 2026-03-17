import Navigation from "@/components/Navigation";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import WhatWeDoSection from "@/components/WhatWeDoSection";
import StoriesSection from "@/components/StoriesSection";
import SecondDonateSection from "@/components/SecondDonateSection";
import PartnersSection from "@/components/PartnersSection";
import FooterSection from "@/components/FooterSection";

const Index = () => {
  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <MissionSection />
      <WhatWeDoSection />
      <StoriesSection />
      <SecondDonateSection />
      <PartnersSection />
      <FooterSection />
    </div>
  );
};

export default Index;
