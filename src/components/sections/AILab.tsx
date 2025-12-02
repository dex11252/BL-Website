import { useInView } from '@/hooks/useInView';
import { Sparkles, LineChart, Wand2, Brain, Layers, Gauge } from 'lucide-react';

const modules = [
  {
    icon: Sparkles,
    title: 'AI Creative Assist',
    description: 'Accelerate ideation with intelligent suggestions while maintaining your unique brand voice.',
    features: ['Concept generation', 'Copy variations', 'Visual direction'],
  },
  {
    icon: LineChart,
    title: 'AI Insight Tools',
    description: 'Data-driven intelligence that informs strategic decisions and optimizes performance.',
    features: ['Trend analysis', 'Audience insights', 'Performance prediction'],
  },
  {
    icon: Wand2,
    title: 'AI Production Enhancement',
    description: 'Streamline workflows and enhance output quality without sacrificing creative integrity.',
    features: ['Batch processing', 'Quality optimization', 'Format adaptation'],
  },
];

export const AILab = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section ref={ref} className="section-spacing relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--primary)) 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container-wide relative z-10">
        {/* Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Brain className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">AI Lab</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            <span className="text-gradient-primary">AI-Assisted</span>, Human-Led
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We leverage cutting-edge AI to enhance speed and precision, 
            but creative strategy remains firmly in human hands.
          </p>
        </div>

        {/* Modules Grid */}
        <div className="grid md:grid-cols-3 gap-6">
          {modules.map((module, index) => (
            <div
              key={module.title}
              className={`glass-panel-hover rounded-2xl p-8 ${
                isInView ? 'animate-fade-up' : 'opacity-0'
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center mb-6">
                <module.icon className="w-7 h-7 text-primary" />
              </div>

              <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                {module.title}
              </h3>

              <p className="text-muted-foreground mb-6 leading-relaxed">
                {module.description}
              </p>

              <div className="space-y-2">
                {module.features.map((feature) => (
                  <div key={feature} className="flex items-center gap-2 text-sm">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className={`mt-12 text-center ${isInView ? 'animate-fade-up-delay-3' : 'opacity-0'}`}>
          <p className="text-sm text-muted-foreground italic">
            "AI enhances our capabilities, but every piece of content is reviewed, 
            refined, and approved by our creative strategists."
          </p>
        </div>
      </div>
    </section>
  );
};
