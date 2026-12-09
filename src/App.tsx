import { FeaturesSection } from "./components/FeaturesSection";
import { HeroSection } from "./components/HeroSection";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { TeamSection } from "./components/TeamSection";
import { WorkflowSection } from "./components/WorkflowSection";

export default function App() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <FeaturesSection />
        <WorkflowSection />
        <TeamSection />
      </main>
      <SiteFooter />
    </>
  );
}
