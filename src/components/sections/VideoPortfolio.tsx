import { useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { Play, ExternalLink } from 'lucide-react';

const categories = ['All', 'Real Estate', 'SaaS', 'Tech', 'Lifestyle'];

const videos = [
  { id: 1, title: 'Luxury Living Campaign', category: 'Real Estate', thumbnail: 'real-estate-1', views: '124K' },
  { id: 2, title: 'SaaS Product Launch', category: 'SaaS', thumbnail: 'saas-1', views: '89K' },
  { id: 3, title: 'Tech Startup Brand Film', category: 'Tech', thumbnail: 'tech-1', views: '256K' },
  { id: 4, title: 'Modern Lifestyle Series', category: 'Lifestyle', thumbnail: 'lifestyle-1', views: '178K' },
  { id: 5, title: 'Premium Property Tour', category: 'Real Estate', thumbnail: 'real-estate-2', views: '92K' },
  { id: 6, title: 'Platform Demo Video', category: 'SaaS', thumbnail: 'saas-2', views: '67K' },
  { id: 7, title: 'AI Innovation Showcase', category: 'Tech', thumbnail: 'tech-2', views: '145K' },
  { id: 8, title: 'Brand Story Documentary', category: 'Lifestyle', thumbnail: 'lifestyle-2', views: '203K' },
];

export const VideoPortfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredVideo, setHoveredVideo] = useState<number | null>(null);
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const filteredVideos = activeFilter === 'All' 
    ? videos 
    : videos.filter(v => v.category === activeFilter);

  return (
    <section ref={ref} className="section-spacing">
      <div className="container-wide">
        {/* Header */}
        <div className={`text-center mb-12 ${isInView ? 'animate-fade-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Video <span className="text-gradient-primary">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Strategic video content that captures attention and drives results.
          </p>
        </div>

        {/* Filters */}
        <div className={`flex flex-wrap justify-center gap-3 mb-12 ${isInView ? 'animate-fade-up-delay-1' : 'opacity-0'}`}>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeFilter === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted/50 text-muted-foreground hover:bg-muted hover:text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Video Grid */}
        <div className={`grid md:grid-cols-2 lg:grid-cols-4 gap-6 ${isInView ? 'animate-fade-up-delay-2' : 'opacity-0'}`}>
          {filteredVideos.map((video, index) => (
            <div
              key={video.id}
              className="group relative aspect-[9/16] rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredVideo(video.id)}
              onMouseLeave={() => setHoveredVideo(null)}
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Placeholder Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-muted to-accent/20" />
              
              {/* Pattern Overlay */}
              <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: `radial-gradient(circle at 2px 2px, hsl(var(--foreground)) 1px, transparent 0)`,
                backgroundSize: '20px 20px',
              }} />

              {/* Hover Glow */}
              <div className={`absolute inset-0 transition-opacity duration-500 ${
                hoveredVideo === video.id ? 'opacity-100' : 'opacity-0'
              }`} style={{
                boxShadow: 'inset 0 0 60px hsl(var(--primary) / 0.4)',
              }} />

              {/* Content Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

              {/* Play Button */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                hoveredVideo === video.id ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
              }`}>
                <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center animate-glow-pulse">
                  <Play className="w-6 h-6 text-primary-foreground ml-1" />
                </div>
              </div>

              {/* Info */}
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">
                    {video.category}
                  </span>
                  <span className="text-xs text-muted-foreground">{video.views} views</span>
                </div>
                <h3 className="font-medium text-foreground line-clamp-2">
                  {video.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
