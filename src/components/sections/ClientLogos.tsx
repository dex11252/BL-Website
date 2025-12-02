import { useInView } from '@/hooks/useInView';

// Using placeholder brand names styled as logo-like text
const logos = [
  'VERTEX', 'NOVA', 'FLUX', 'PRISM', 'ATLAS', 'ORBIT',
  'ZENITH', 'APEX', 'NEXUS', 'CIPHER', 'ECHO', 'PULSE',
  'FORGE', 'DRIFT', 'BLOOM', 'SPARK', 'RISE', 'WAVE',
  'LUNAR', 'SOLAR', 'VIBE', 'AURA', 'HALO', 'ZEST'
];

export const ClientLogos = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="py-20 border-y border-border/30 overflow-hidden">
      <div className={`text-center mb-12 ${isInView ? 'animate-fade-up' : 'opacity-0'}`}>
        <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">
          Trusted by Industry Leaders
        </p>
      </div>

      <div className="relative">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />

        {/* Marquee Container */}
        <div className="flex animate-marquee">
          {[...logos, ...logos].map((logo, index) => (
            <div
              key={`${logo}-${index}`}
              className="flex-shrink-0 px-8 md:px-12 flex items-center justify-center"
            >
              <span className="text-xl md:text-2xl font-display font-bold text-muted-foreground/40 hover:text-muted-foreground/70 transition-colors duration-300 tracking-wider">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
