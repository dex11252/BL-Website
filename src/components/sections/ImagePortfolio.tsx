import { useState } from 'react';
import { useInView } from '@/hooks/useInView';
import { ZoomIn } from 'lucide-react';

const categories = ['All', 'Memes', 'AI Visuals', 'Carousels', 'Ads'];

const images = [
  { id: 1, title: 'Viral Meme Campaign', category: 'Memes', color: 'from-purple-500/30 to-pink-500/30' },
  { id: 2, title: 'AI Brand Visual', category: 'AI Visuals', color: 'from-cyan-500/30 to-blue-500/30' },
  { id: 3, title: 'Educational Carousel', category: 'Carousels', color: 'from-green-500/30 to-teal-500/30' },
  { id: 4, title: 'Performance Ad Creative', category: 'Ads', color: 'from-orange-500/30 to-red-500/30' },
  { id: 5, title: 'Trend Meme Series', category: 'Memes', color: 'from-violet-500/30 to-purple-500/30' },
  { id: 6, title: 'Generative Art Campaign', category: 'AI Visuals', color: 'from-blue-500/30 to-indigo-500/30' },
  { id: 7, title: 'Product Carousel', category: 'Carousels', color: 'from-emerald-500/30 to-green-500/30' },
  { id: 8, title: 'Social Ad Set', category: 'Ads', color: 'from-rose-500/30 to-orange-500/30' },
  { id: 9, title: 'Industry Meme Pack', category: 'Memes', color: 'from-fuchsia-500/30 to-violet-500/30' },
  { id: 10, title: 'AI Concept Art', category: 'AI Visuals', color: 'from-sky-500/30 to-cyan-500/30' },
  { id: 11, title: 'Story Carousel', category: 'Carousels', color: 'from-lime-500/30 to-emerald-500/30' },
  { id: 12, title: 'Retargeting Ads', category: 'Ads', color: 'from-amber-500/30 to-rose-500/30' },
];

export const ImagePortfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [hoveredImage, setHoveredImage] = useState<number | null>(null);
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const filteredImages = activeFilter === 'All' 
    ? images 
    : images.filter(i => i.category === activeFilter);

  return (
    <section ref={ref} className="section-spacing bg-muted/20">
      <div className="container-wide">
        {/* Header */}
        <div className={`text-center mb-12 ${isInView ? 'animate-fade-up' : 'opacity-0'}`}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-6">
            Creative <span className="text-gradient-primary">Gallery</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Visual content engineered to stop the scroll and start conversations.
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

        {/* Image Grid */}
        <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 ${isInView ? 'animate-fade-up-delay-2' : 'opacity-0'}`}>
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative aspect-square rounded-2xl overflow-hidden cursor-pointer"
              onMouseEnter={() => setHoveredImage(image.id)}
              onMouseLeave={() => setHoveredImage(null)}
            >
              {/* Gradient Background */}
              <div className={`absolute inset-0 bg-gradient-to-br ${image.color}`} />
              
              {/* Pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `linear-gradient(45deg, hsl(var(--foreground)) 25%, transparent 25%), 
                                  linear-gradient(-45deg, hsl(var(--foreground)) 25%, transparent 25%), 
                                  linear-gradient(45deg, transparent 75%, hsl(var(--foreground)) 75%), 
                                  linear-gradient(-45deg, transparent 75%, hsl(var(--foreground)) 75%)`,
                backgroundSize: '20px 20px',
                backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px',
              }} />

              {/* Hover Effects */}
              <div className={`absolute inset-0 transition-all duration-500 ${
                hoveredImage === image.id 
                  ? 'bg-background/60 backdrop-blur-sm' 
                  : 'bg-transparent'
              }`} />

              {/* Glow Border on Hover */}
              <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${
                hoveredImage === image.id 
                  ? 'shadow-[inset_0_0_0_2px_hsl(var(--primary)),0_0_30px_hsl(var(--primary)/0.3)]' 
                  : ''
              }`} />

              {/* Zoom Icon */}
              <div className={`absolute inset-0 flex items-center justify-center transition-all duration-300 ${
                hoveredImage === image.id ? 'opacity-100 scale-100' : 'opacity-0 scale-75'
              }`}>
                <div className="w-12 h-12 rounded-full bg-primary/90 flex items-center justify-center">
                  <ZoomIn className="w-5 h-5 text-primary-foreground" />
                </div>
              </div>

              {/* Info */}
              <div className={`absolute bottom-0 left-0 right-0 p-4 transition-all duration-300 ${
                hoveredImage === image.id ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
              }`}>
                <span className="px-2 py-0.5 rounded-full bg-primary/20 text-primary text-xs font-medium">
                  {image.category}
                </span>
                <h3 className="mt-2 font-medium text-foreground text-sm">
                  {image.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
