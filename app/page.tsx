import DirectionalTransition from '@/components/DirectionalTransition';
import Experience from '@/components/Experience';
import Hero from '@/components/Hero';

export default function Home() {
  return (
    <DirectionalTransition>
      <main id="main-content" className="relative z-10">
        <Hero />
        <Experience />
      </main>
    </DirectionalTransition>
  );
}
