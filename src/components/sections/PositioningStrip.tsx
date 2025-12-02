import { Zap, Users, Cpu, Rocket } from 'lucide-react';
import { useInView } from '@/hooks/useInView';

const pillars = [
  {
    icon: Zap,
    title: 'Strategic Content Engine',
    description: 'Systems that scale',
  },
  {
    icon: Users,
    title: 'Human-Led Creative',
    description: 'Authentic storytelling',
  },
  {
    icon: Cpu,
    title: 'AI-Assisted Efficiency',
    description: 'Smart optimization',
  },
  {
    icon: Rocket,
    title: 'Rapid Execution',
    description: 'Speed to market',
  },
];

export const PositioningStrip = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  return (
    <section ref={ref} className="py-16 border-y border-border/30">
      <div className="container-wide">
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {pillars.map((pillar, index) => (
            <div
              key={pillar.title}
              className={`pill-badge group cursor-default ${
                isInView ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center transition-colors group-hover:bg-primary/20">
                <pillar.icon className="w-4 h-4 text-primary" />
              </div>
              <div className="text-left">
                <div className="font-medium text-foreground">{pillar.title}</div>
                <div className="text-xs text-muted-foreground">{pillar.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
