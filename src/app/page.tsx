import HomeExperience from '@/components/home/HomeExperience';
import TechSection from '@/components/home/TechSection';
import MadeInIndiaSection from '@/components/home/MadeInIndiaSection';
import EcosystemSection from '@/components/home/EcosystemSection';
import FinalEnding from '@/components/home/FinalEnding';

export default function Home() {
  return (
    <main className="relative bg-black w-full">
      {/* Cinematic scroll experience — 5 image sequences */}
      <HomeExperience />

      {/* Technology features */}
      <TechSection />

      {/* Product ecosystem */}
      <EcosystemSection />

      {/* Made in India */}
      <MadeInIndiaSection />

      {/* Final cinematic ending */}
      <FinalEnding />
    </main>
  );
}