import { useEffect, useState, useRef } from 'react';
import { ArrowRight, Download, TrendingUp, Users, Eye, BarChart3 } from 'lucide-react';

const metrics = [
  { label: 'Followers Gained', value: '+247K', icon: Users, progress: 85 },
  { label: 'Engagement Rate', value: '8.4%', icon: TrendingUp, progress: 72 },
  { label: 'Monthly Reach', value: '12.8M', icon: Eye, progress: 91 },
  { label: 'Content Pieces', value: '340+', icon: BarChart3, progress: 68 },
];

const Particle = ({ delay, left, top }: { delay: number; left: string; top: string }) => (
  <div
    className="particle"
    style={{
      left,
      top,
      animationDelay: `${delay}s`,
    }}
  />
);

export const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedProgress, setAnimatedProgress] = useState<number[]>([0, 0, 0, 0]);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsVisible(true);
    const timer = setTimeout(() => {
      setAnimatedProgress(metrics.map(m => m.progress));
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const handleDashboardHover = () => {
    setAnimatedProgress([0, 0, 0, 0]);
    setTimeout(() => {
      setAnimatedProgress(metrics.map(m => m.progress));
    }, 50);
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0" style={{ background: 'var(--gradient-hero)' }} />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />
      
      {/* Particles */}
      <div className="particles">
        {Array.from({ length: 20 }).map((_, i) => (
          <Particle
            key={i}
            delay={i * 0.5}
            left={`${Math.random() * 100}%`}
            top={`${Math.random() * 100}%`}
          />
        ))}
      </div>

      <div className="container-wide relative z-10 py-20 lg:py-32">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left Content */}
          <div className={`space-y-8 ${isVisible ? 'animate-blur-in' : 'opacity-0'}`}>
            <div className="space-y-6">
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-bold leading-[1.1] tracking-tight">
                <span className="text-foreground">Build a </span>
                <span className="text-gradient-primary">Social Presence</span>
                <br />
                <span className="text-foreground">That Commands </span>
                <span className="text-gradient-primary">Attention</span>
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed">
                Strategic content systems designed by humans, enhanced by modern tools. 
                We partner with ambitious brands to deliver measurable, consistent growth.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <button className="btn-primary-glow group flex items-center justify-center gap-3">
                Book a Strategy Call
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              <button className="btn-outline-glow flex items-center justify-center gap-3">
                <Download className="w-5 h-5" />
                Download Company Deck
              </button>
            </div>

            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 border-2 border-background flex items-center justify-center"
                  >
                    <span className="text-xs font-medium text-foreground/80">
                      {['A', 'B', 'C', 'D'][i - 1]}
                    </span>
                  </div>
                ))}
              </div>
              <div className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">150+</span> brands trust our process
              </div>
            </div>
          </div>

          {/* Right Content - Growth Dashboard */}
          <div className={`${isVisible ? 'animate-fade-up-delay-2' : 'opacity-0'}`}>
            <div 
              className="glass-panel rounded-3xl p-8 space-y-6 animate-float cursor-pointer"
              onMouseEnter={handleDashboardHover}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-display font-semibold text-foreground">Growth Dashboard</h3>
                <span className="px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                  Live Metrics
                </span>
              </div>

              <div className="space-y-5">
                {metrics.map((metric, index) => (
                  <div key={metric.label} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                          <metric.icon className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm text-muted-foreground">{metric.label}</span>
                      </div>
                      <span className="text-lg font-display font-semibold text-foreground">
                        {metric.value}
                      </span>
                    </div>
                    <div className="metric-bar">
                      <div
                        className="metric-bar-fill"
                        style={{
                          width: `${animatedProgress[index]}%`,
                          transitionDelay: `${index * 150}ms`,
                          transitionDuration: '1s',
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border/50">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Performance Index</span>
                  <span className="text-accent font-semibold">+34% vs. last quarter</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
