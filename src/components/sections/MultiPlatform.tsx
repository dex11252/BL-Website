import { useState, useEffect } from 'react';
import { useInView } from '@/hooks/useInView';
import { Check, TrendingUp, Users, MessageCircle, Heart } from 'lucide-react';

const platforms = [
  {
    id: 'x',
    name: 'X (Twitter)',
    headline: 'Dominate the Conversation',
    subtext: 'Build authority and drive engagement through strategic content and community management.',
    deliverables: [
      'Daily strategic posts',
      'Thread campaigns',
      'Community engagement',
      'Trend monitoring',
      'Influencer outreach',
    ],
    metrics: [
      { label: 'Avg. Impressions', value: '2.4M', trend: '+45%', progress: 70 },
      { label: 'Engagement Rate', value: '6.8%', trend: '+23%', progress: 80 },
      { label: 'Follower Growth', value: '+18K/mo', trend: '+67%', progress: 90 },
    ],
    insight: 'Threads generate 3x more engagement than single posts.',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    headline: 'Visual Storytelling That Converts',
    subtext: 'Premium visual content designed to captivate your audience and drive meaningful action.',
    deliverables: [
      'Feed posts & carousels',
      'Reels production',
      'Story campaigns',
      'Highlight curation',
      'DM engagement strategy',
    ],
    metrics: [
      { label: 'Avg. Reach', value: '890K', trend: '+52%', progress: 75 },
      { label: 'Save Rate', value: '4.2%', trend: '+38%', progress: 85 },
      { label: 'Profile Visits', value: '+45K/mo', trend: '+71%', progress: 92 },
    ],
    insight: 'Reels consistently outperform static posts by 4x in reach.',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    headline: 'Community-Driven Growth',
    subtext: 'Strategic presence that builds trust and drives conversions across demographics.',
    deliverables: [
      'Page management',
      'Group engagement',
      'Event promotion',
      'Ad creative support',
      'Review management',
    ],
    metrics: [
      { label: 'Page Reach', value: '1.2M', trend: '+34%', progress: 72 },
      { label: 'Link Clicks', value: '24K/mo', trend: '+56%', progress: 78 },
      { label: 'Lead Generation', value: '+380/mo', trend: '+89%', progress: 88 },
    ],
    insight: 'Video content drives 2x more lead conversions.',
  },
];

export const MultiPlatform = () => {
  const [activeTab, setActiveTab] = useState('x');
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const activePlatform = platforms.find(p => p.id === activeTab)!;
  const [animatedProgress, setAnimatedProgress] = useState<number[]>([0, 0, 0]);
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  // Animate on scroll into view
  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        setAnimatedProgress(activePlatform.metrics.map(m => m.progress));
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isInView, activePlatform]);

  // Reset animation when tab changes
  useEffect(() => {
    setAnimatedProgress([0, 0, 0]);
    const timer = setTimeout(() => {
      setAnimatedProgress(activePlatform.metrics.map(m => m.progress));
    }, 100);
    return () => clearTimeout(timer);
  }, [activeTab]);

  const handleCardHover = (index: number) => {
    setHoveredCard(index);
    // Reset this specific bar and animate
    const newProgress = [...animatedProgress];
    newProgress[index] = 0;
    setAnimatedProgress(newProgress);
    setTimeout(() => {
      setAnimatedProgress(prev => {
        const updated = [...prev];
        updated[index] = activePlatform.metrics[index].progress;
        return updated;
      });
    }, 50);
  };

  return (
    <section ref={ref} className="section-spacing">
      <div className="container-wide">
        {/* Header */}
        <div className={`text-center mb-16 ${isInView ? 'animate-fade-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Multi-Platform <span className="text-gradient-primary">Mastery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Unified strategy, platform-specific execution. We understand the nuances that drive results on each channel.
          </p>
        </div>

        {/* Tabs */}
        <div className={`flex justify-center gap-2 mb-12 ${isInView ? 'animate-fade-up-delay-1' : 'opacity-0'}`}>
          {platforms.map((platform) => (
            <button
              key={platform.id}
              onClick={() => setActiveTab(platform.id)}
              className={`px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                activeTab === platform.id
                  ? 'bg-primary text-primary-foreground shadow-lg shadow-primary/25'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {platform.name}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className={`glass-panel rounded-3xl p-8 md:p-12 ${isInView ? 'animate-fade-up-delay-2' : 'opacity-0'}`}>
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Side */}
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl md:text-3xl font-display font-bold mb-4">
                  {activePlatform.headline}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {activePlatform.subtext}
                </p>
              </div>

              <div>
                <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider mb-4">
                  Deliverables
                </h4>
                <div className="space-y-3">
                  {activePlatform.deliverables.map((item) => (
                    <div key={item} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-foreground">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="glass-panel rounded-xl p-4 border-l-4 border-accent">
                <p className="text-sm text-muted-foreground">
                  <span className="text-accent font-medium">Quick Insight:</span> {activePlatform.insight}
                </p>
              </div>
            </div>

            {/* Right Side - Metrics */}
            <div className="space-y-6">
              <h4 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
                Performance Metrics
              </h4>
              {activePlatform.metrics.map((metric, index) => (
                <div
                  key={metric.label}
                  className="glass-panel-hover rounded-2xl p-6 cursor-pointer"
                  onMouseEnter={() => handleCardHover(index)}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-muted-foreground">{metric.label}</span>
                    <span className="text-accent text-sm font-medium">{metric.trend}</span>
                  </div>
                  <div className="text-3xl font-display font-bold text-foreground">
                    {metric.value}
                  </div>
                  <div className="mt-4 metric-bar">
                    <div
                      className="metric-bar-fill"
                      style={{ 
                        width: `${animatedProgress[index]}%`,
                        transitionDuration: '1s',
                        transitionTimingFunction: 'ease-out'
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
