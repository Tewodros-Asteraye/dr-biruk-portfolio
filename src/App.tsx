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
import { PortfolioDataProvider } from '@/context/PortfolioData';
import { AdminStudio } from '@/components/AdminStudio';

function App() {
  useSmoothScroll();

  return (
    <PortfolioDataProvider>
      <div className="min-h-screen overflow-x-clip bg-[#FAFAF7] font-sans text-[#101828] antialiased">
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
        <AdminStudio />
      </div>
    </PortfolioDataProvider>
  );
}

export default App;
