import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillsCard from "@/components/SkillsCard";
import NeuralEngine from "@/components/NeuralEngine";
import ProjectsGrid from "@/components/ProjectsGrid";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      {/* Faint global grid + noise texture layers */}
      <div className="pointer-events-none fixed inset-0 z-0 bg-grid-faint bg-[size:64px_64px] opacity-[0.4]" />
      <div className="noise-overlay pointer-events-none fixed inset-0 z-0" />

      <div className="relative z-10">
        <Navbar />
        <Hero />
        <SkillsCard />
        <NeuralEngine />
        <ProjectsGrid />
        <Footer />
      </div>
    </main>
  );
}
