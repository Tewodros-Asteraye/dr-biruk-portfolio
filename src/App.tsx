import { useSmoothScroll } from '@/hooks/useSmoothScroll';
import { CustomCursor } from '@/components/CustomCursor';
import { BackToTop, ScrollProgress } from '@/components/ScrollExperience';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { GlobalFootprint } from '@/components/GlobalFootprint';
import { About } from '@/components/About';
import { Education } from '@/components/Education';
import { Research } from '@/components/Research';
import { International } from '@/components/International';
import { Business } from '@/components/Business';
import { Projects } from '@/components/Projects';
import { Partnerships } from '@/components/Partnerships';
import { Testimonials } from '@/components/Testimonials';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';

function App() {
  useSmoothScroll();

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <CustomCursor />
      <ScrollProgress />
      <Header />
      <main>
        <Hero />
        <GlobalFootprint />
        <About />
        <Education />
        <Research />
        <International />
        <Business />
        <Projects />
        <Partnerships />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default App;
