import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/sections/Hero';
import { PositioningStrip } from '@/components/sections/PositioningStrip';
import { MultiPlatform } from '@/components/sections/MultiPlatform';
import { AILab } from '@/components/sections/AILab';
import { Services } from '@/components/sections/Services';
import { ClientLogos } from '@/components/sections/ClientLogos';
import { VideoPortfolio } from '@/components/sections/VideoPortfolio';
import { ImagePortfolio } from '@/components/sections/ImagePortfolio';
import { Blog } from '@/components/sections/Blog';
import { FinalCTA } from '@/components/sections/FinalCTA';
import { Footer } from '@/components/sections/Footer';

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      
      <main>
        <Hero />
        <PositioningStrip />
        <MultiPlatform />
        <section id="ai-lab">
          <AILab />
        </section>
        <section id="services">
          <Services />
        </section>
        <ClientLogos />
        <section id="work">
          <VideoPortfolio />
          <ImagePortfolio />
        </section>
        <section id="blog">
          <Blog />
        </section>
        <section id="contact">
          <FinalCTA />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
