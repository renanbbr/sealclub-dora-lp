import HeroSection from "../components/HeroSection";
import HighlightsSection from "../components/HighlightsSection";
import ProblemSection from "../components/ProblemSection";
import SolutionSection from "../components/SolutionSection";
import BrandsSection from "../components/BrandsSection";
import ComparisonSection from "../components/ComparisonSection";
import PlansSection from "../components/PlansSection";
import TestimonialsSection from "../components/TestimonialsSection";
import RulesSection from "../components/RulesSection";

export default function Page() {
  return (
    <main className="flex flex-col">
      <HeroSection />
      <HighlightsSection />
      <ProblemSection />
      <SolutionSection />
      <BrandsSection />
      <ComparisonSection />
      <PlansSection />
      <TestimonialsSection />
      <RulesSection />
    </main>
  );
}