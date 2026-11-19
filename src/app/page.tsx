import Hero from "@/components/home/Hero";
import TrustBar from "@/components/home/TrustBar";
import VideoResults from "@/components/home/VideoResults";
import BentoAdvantages from "@/components/home/BentoAdvantages";
import PopularServices from "@/components/home/PopularServices";
import BeforeAfterTeaser from "@/components/home/BeforeAfterTeaser";
import ReviewsSection from "@/components/reviews/ReviewsSection";
import BranchesSection from "@/components/branches/BranchesSection";
import FinalCta from "@/components/home/FinalCta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <VideoResults />
      <BentoAdvantages />
      <BeforeAfterTeaser />
      <PopularServices />
      <ReviewsSection limit={6} />
      <BranchesSection />
      <FinalCta />
    </>
  );
}
