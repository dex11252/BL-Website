import { useState, useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { 
  Layers, Palette, BarChart2, Megaphone, Video, PenTool,
  Target, Users, Globe, Smartphone, Mail, TrendingUp,
  ChevronLeft, ChevronRight
} from 'lucide-react';

const categories = [
  {
    id: 'core',
    name: 'Core Systems',
    services: [
      {
        icon: Layers,
        title: 'Content Strategy',
        bullets: ['Brand positioning', 'Content pillars', 'Editorial calendar'],
        impact: 'High',
      },
      {
        icon: Users,
        title: 'Community Management',
        bullets: ['Engagement protocols', '24/7 monitoring', 'Crisis response'],
        impact: 'High',
      },
      {
        icon: BarChart2,
        title: 'Analytics & Reporting',
        bullets: ['Custom dashboards', 'ROI tracking', 'Monthly insights'],
        impact: 'Medium',
      },
      {
        icon: Target,
        title: 'Audience Development',
        bullets: ['Persona mapping', 'Growth targeting', 'Retention strategy'],
        impact: 'High',
      },
    ],
  },
  {
    id: 'creative',
    name: 'Creative Modules',
    services: [
      {
        icon: Video,
        title: 'Video Production',
        bullets: ['Short-form content', 'Brand films', 'Motion graphics'],
        impact: 'High',
      },
      {
        icon: Palette,
        title: 'Visual Design',
        bullets: ['Brand identity', 'Social templates', 'Ad creative'],
        impact: 'High',
      },
      {
        icon: PenTool,
        title: 'Copywriting',
        bullets: ['Brand voice', 'Captions & hooks', 'Long-form content'],
        impact: 'Medium',
      },
      {
        icon: Smartphone,
        title: 'UGC Coordination',
        bullets: ['Creator sourcing', 'Brief development', 'Quality control'],
        impact: 'Medium',
      },
    ],
  },
  {
    id: 'optimization',
    name: 'Optimization Tools',
    services: [
      {
        icon: TrendingUp,
        title: 'Performance Marketing',
        bullets: ['Paid social', 'A/B testing', 'Budget optimization'],
        impact: 'High',
      },
      {
        icon: Globe,
        title: 'Influencer Partnerships',
        bullets: ['Vetting & outreach', 'Campaign management', 'ROI tracking'],
        impact: 'Medium',
      },
      {
        icon: Mail,
        title: 'Cross-Channel Integration',
        bullets: ['Email sync', 'Website alignment', 'Funnel optimization'],
        impact: 'Medium',
      },
      {
        icon: Megaphone,
        title: 'PR & Amplification',
        bullets: ['Media relations', 'Thought leadership', 'Event coverage'],
        impact: 'Low',
      },
    ],
  },
];

const impactColors: Record<string, string> = {
  High: 'bg-primary/20 text-primary',
  Medium: 'bg-accent/20 text-accent',
  Low: 'bg-secondary/20 text-secondary',
};

export const Services = () => {
  const [activeCategory, setActiveCategory] = useState('core');
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const activeServices = categories.find(c => c.id === activeCategory)?.services || [];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 320;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section ref={ref} className="section-spacing">
      <div className="container-wide">
        {/* Header */}
        <div className={`text-center mb-12 ${isInView ? 'animate-fade-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Full-Spectrum <span className="text-gradient-primary">Services</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Modular capabilities that adapt to your needs. Every service designed for measurable impact.
          </p>
        </div>

        {/* Category Tabs */}
        <div className={`flex justify-center gap-3 mb-12 ${isInView ? 'animate-fade-up-delay-1' : 'opacity-0'}`}>
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        {/* Services Carousel */}
        <div className={`relative ${isInView ? 'animate-fade-up-delay-2' : 'opacity-0'}`}>
          {/* Navigation Buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ChevronLeft className="w-5 h-5 text-foreground" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 w-12 h-12 rounded-full glass-panel flex items-center justify-center hover:bg-muted transition-colors"
          >
            <ChevronRight className="w-5 h-5 text-foreground" />
          </button>

          {/* Scrollable Container */}
          <div
            ref={scrollRef}
            className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 px-2"
          >
            {activeServices.map((service, index) => (
              <div
                key={service.title}
                className="flex-shrink-0 w-[300px] snap-start glass-panel-hover rounded-2xl p-6"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${impactColors[service.impact]}`}>
                    {service.impact} Impact
                  </span>
                </div>

                <h3 className="text-lg font-display font-semibold mb-4 text-foreground">
                  {service.title}
                </h3>

                <ul className="space-y-2">
                  {service.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-1 h-1 rounded-full bg-primary" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
