import Hero from "@/components/home/Hero";
import Intro from "@/components/home/Intro";
import Services from "@/components/home/Services";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import CinematicDetail from "@/components/home/CinematicDetail";
import Categories from "@/components/home/Categories";
import Philosophy from "@/components/home/Philosophy";
import Process from "@/components/home/Process";
import InspirationSection from "@/components/home/InspirationSection";
import Testimonials from "@/components/home/Testimonials";
import FinalCTA from "@/components/home/FinalCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Intro />
      <Services />
      <FeaturedProjects />
      <CinematicDetail />
      <Categories />
      <Philosophy />
      <Process />
      <InspirationSection />
      <Testimonials />
      <FinalCTA />
    </>
  );
}
