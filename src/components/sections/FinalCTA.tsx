import { useEffect, useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { ArrowRight, Download, TrendingUp } from 'lucide-react';

export const FinalCTA = () => {
  const { ref, isInView } = useInView({ threshold: 0.2 });
  const [animateGraph, setAnimateGraph] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => setAnimateGraph(true), 300);
      return () => clearTimeout(timer);
    }
  }, [isInView]);

  // Generate growth curve points
  const generatePath = () => {
    const points = [];
    const width = 400;
    const height = 200;
    
    for (let i = 0; i <= 100; i++) {
      const x = (i / 100) * width;
      // Exponential growth curve
      const progress = i / 100;
      const y = height - (height * 0.1 + height * 0.8 * Math.pow(progress, 2));
      points.push(`${x},${y}`);
    }
    
    return points.join(' ');
  };

  return (
    <section ref={ref} className="section-spacing relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0" style={{ 
        background: 'radial-gradient(ellipse at 50% 100%, hsl(270 35% 15% / 0.4) 0%, transparent 60%)' 
      }} />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-background" />

      <div className="container-narrow relative z-10">
        <div className={`text-center ${isInView ? 'animate-blur-in' : 'opacity-0'}`}>
          {/* Growth Graph */}
          <div className="mb-12 flex justify-center">
            <div className="relative w-full max-w-md">
              <svg
                viewBox="0 0 400 200"
                className="w-full h-auto"
                preserveAspectRatio="xMidYMid meet"
              >
                {/* Grid Lines */}
                <defs>
                  <linearGradient id="graphGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" stopOpacity="0.2" />
                    <stop offset="100%" stopColor="hsl(var(--accent))" stopOpacity="0.6" />
                  </linearGradient>
                  <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(var(--primary))" />
                    <stop offset="100%" stopColor="hsl(var(--accent))" />
                  </linearGradient>
                </defs>

                {/* Background Grid */}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={`h-${i}`}
                    x1="0"
                    y1={i * 50}
                    x2="400"
                    y2={i * 50}
                    stroke="hsl(var(--border))"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                ))}
                {[0, 1, 2, 3, 4].map((i) => (
                  <line
                    key={`v-${i}`}
                    x1={i * 100}
                    y1="0"
                    x2={i * 100}
                    y2="200"
                    stroke="hsl(var(--border))"
                    strokeWidth="0.5"
                    opacity="0.3"
                  />
                ))}

                {/* Area Fill */}
                <polygon
                  points={`0,200 ${generatePath()} 400,200`}
                  fill="url(#graphGradient)"
                  className={`transition-all duration-1500 ${animateGraph ? 'opacity-100' : 'opacity-0'}`}
                />

                {/* Growth Line */}
                <polyline
                  points={generatePath()}
                  fill="none"
                  stroke="url(#lineGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className={`transition-all duration-1500 ${animateGraph ? 'opacity-100' : 'opacity-0'}`}
                  style={{
                    strokeDasharray: 600,
                    strokeDashoffset: animateGraph ? 0 : 600,
                    transition: 'stroke-dashoffset 2s ease-out',
                  }}
                />

                {/* End Point Glow */}
                <circle
                  cx="400"
                  cy="18"
                  r="8"
                  fill="hsl(var(--accent))"
                  className={`transition-all duration-500 delay-1000 ${animateGraph ? 'opacity-100' : 'opacity-0'}`}
                >
                  <animate
                    attributeName="r"
                    values="6;10;6"
                    dur="2s"
                    repeatCount="indefinite"
                  />
                </circle>
              </svg>

              {/* Labels */}
              <div className="flex justify-between mt-4 text-sm text-muted-foreground">
                <span>Brand Today</span>
                <span className="text-accent font-medium">Full Potential</span>
              </div>
            </div>
          </div>

          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-display font-bold mb-6 leading-tight">
            Ready to Build a Social Media System
            <br />
            <span className="text-gradient-primary">That Actually Scales?</span>
          </h2>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Partner with strategic experts who blend human creativity with modern tools 
            to deliver consistent, measurable growth.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="btn-primary-glow group flex items-center justify-center gap-3">
              Book Strategy Call
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </button>
            <button className="btn-outline-glow flex items-center justify-center gap-3">
              <Download className="w-5 h-5" />
              Download Company Deck
            </button>
          </div>

          {/* Trust Indicators */}
          <div className="mt-12 flex items-center justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-green-500" />
              <span>Currently accepting clients</span>
            </div>
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-accent" />
              <span>150+ brands scaled</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
