import { useRef } from 'react';
import { useInView } from '@/hooks/useInView';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const posts = [
  {
    id: 1,
    title: 'The Art of Algorithmic Storytelling',
    excerpt: 'How to craft content that resonates with both audiences and platform algorithms.',
    category: 'Content Strategy',
    readTime: '5 min',
  },
  {
    id: 2,
    title: 'Building Authority on X in 2024',
    excerpt: 'Strategic approaches to establishing thought leadership in a crowded space.',
    category: 'X Marketing',
    readTime: '7 min',
  },
  {
    id: 3,
    title: 'Reels That Convert: A Framework',
    excerpt: 'Breaking down the anatomy of high-performing Instagram video content.',
    category: 'Instagram Growth',
    readTime: '6 min',
  },
  {
    id: 4,
    title: 'The Visual Hierarchy Playbook',
    excerpt: 'Design principles that stop the scroll and drive engagement.',
    category: 'Creative / Design',
    readTime: '4 min',
  },
  {
    id: 5,
    title: 'Brand Voice in the Age of AI',
    excerpt: 'Maintaining authenticity while leveraging modern tools.',
    category: 'Brand Building',
    readTime: '8 min',
  },
  {
    id: 6,
    title: 'Content Calendars That Actually Work',
    excerpt: 'Operational frameworks for consistent, strategic publishing.',
    category: 'Content Strategy',
    readTime: '5 min',
  },
];

const categoryColors: Record<string, string> = {
  'Content Strategy': 'bg-primary/20 text-primary',
  'X Marketing': 'bg-blue-500/20 text-blue-400',
  'Instagram Growth': 'bg-pink-500/20 text-pink-400',
  'Creative / Design': 'bg-purple-500/20 text-purple-400',
  'Brand Building': 'bg-amber-500/20 text-amber-400',
};

export const Blog = () => {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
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
        <div className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 ${isInView ? 'animate-fade-up' : 'opacity-0'}`}>
          <div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold mb-4">
              Insights & <span className="text-gradient-primary">Resources</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              Strategic thinking and tactical guides from our team.
            </p>
          </div>
          
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-muted transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-foreground" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 rounded-full glass-panel flex items-center justify-center hover:bg-muted transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-foreground" />
            </button>
          </div>
        </div>

        {/* Blog Cards Horizontal Scroll */}
        <div
          ref={scrollRef}
          className={`flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-6 px-6 ${
            isInView ? 'animate-fade-up-delay-1' : 'opacity-0'
          }`}
        >
          {posts.map((post, index) => (
            <article
              key={post.id}
              className="flex-shrink-0 w-[350px] snap-start glass-panel-hover rounded-2xl p-6 group cursor-pointer"
            >
              {/* Category & Time */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${categoryColors[post.category]}`}>
                  {post.category}
                </span>
                <span className="text-xs text-muted-foreground">{post.readTime} read</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-display font-semibold mb-3 text-foreground group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="text-muted-foreground text-sm mb-6 line-clamp-2">
                {post.excerpt}
              </p>

              {/* Read More */}
              <div className="flex items-center gap-2 text-sm font-medium text-primary group-hover:gap-3 transition-all">
                Read Article
                <ArrowRight className="w-4 h-4" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
