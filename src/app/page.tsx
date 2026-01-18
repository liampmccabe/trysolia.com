import { HeroSection } from "@/components/sections/HeroSection";
import { SocialProofSection } from "@/components/sections/SocialProofSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { AppleWatchSection } from "@/components/sections/AppleWatchSection";
import { DownloadCTASection } from "@/components/sections/DownloadCTASection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <SocialProofSection />
      <FeaturesSection />
      <AppleWatchSection />
      <DownloadCTASection />
    </>
  );
}
