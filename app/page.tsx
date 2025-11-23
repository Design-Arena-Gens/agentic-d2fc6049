import CoachSimulator from "../components/CoachSimulator";
import FeatureGrid from "../components/FeatureGrid";
import Footer from "../components/Footer";
import HabitsTimeline from "../components/HabitsTimeline";
import HeroSection from "../components/HeroSection";
import ResourceGallery from "../components/ResourceGallery";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <CoachSimulator />
      <HabitsTimeline />
      <ResourceGallery />
      <Footer />
    </>
  );
}
