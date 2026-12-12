import { FeaturesSection } from "./components/FeaturesSection";
import { HeroSection } from "./components/HeroSection";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { TeamSection } from "./components/TeamSection";
import { WorkflowSection } from "./components/WorkflowSection";
import { PageTrail } from "./components/PageTrail";
import {
  SpendingStory,
  ReceiptStory,
  Questions,
} from "./components/ProductStories";
import { useScrollMotion } from "./useScrollMotion";
import "./stories.css";

export default function App() {
  useScrollMotion();
  return (
    <>
      <SiteHeader />
      <main className="relative">
        <PageTrail />
        <HeroSection />
        <SpendingStory />
        <FeaturesSection />
        <ReceiptStory />
        <WorkflowSection />
        <Questions />
        <TeamSection />
      </main>
      <SiteFooter />
    </>
  );
}
