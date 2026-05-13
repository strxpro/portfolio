import { setRequestLocale } from 'next-intl/server';
import { Preloader } from '@/components/Preloader';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { ProjectsSection } from '@/components/ProjectsSection';
import { Skills } from '@/components/Skills';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { SmoothScroll } from '@/components/SmoothScroll';
import { Cursor } from '@/components/Cursor';
import { Noise } from '@/components/Noise';
import { Scene } from '@/components/scene/Scene';

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <SmoothScroll>
      <Preloader />
      <Scene />
      <Cursor />
      <Noise />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <ProjectsSection />
        <Skills />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </SmoothScroll>
  );
}
