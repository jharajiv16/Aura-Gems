import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const BLOG_POSTS = [
  {
    id: 1,
    title: "How to Cleanse and Charge Your Crystals",
    category: "Guides",
    date: "March 10, 2026",
    excerpt: "Learn the ancient methods of purifying your gemstone jewelry using moonlight, sage, and sound to reset their natural vibrations.",
    image: "/amethyst_bracelet.png"
  },
  {
    id: 2,
    title: "Understanding Zodiac Gemstones",
    category: "Astrology",
    date: "February 24, 2026",
    excerpt: "Discover which crystals align perfectly with your astrological sun, moon, and rising signs for maximum energetic benefit.",
    image: "/tigereye_bracelet.png"
  },
  {
    id: 3,
    title: "The Difference Between Amethyst and Purple Fluorite",
    category: "Education",
    date: "February 05, 2026",
    excerpt: "While they may look similar to the untrained eye, these two powerful purple stones serve entirely different energetic purposes.",
    image: "/hero_banner.png"
  }
];

const Blog = () => {
  return (
    <div className="bg-aura-black text-aura-light min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 text-center">Spiritual <span className="text-aura-gold">Journal</span></h1>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">Insights, guides, and educational content on crystal healing and spiritual wellness.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {BLOG_POSTS.map(post => (
            <article key={post.id} className="group cursor-pointer bg-aura-dark border border-aura-gold/5 hover:border-aura-gold/30 transition-colors">
              <div className="aspect-video overflow-hidden relative border-b border-aura-gold/10">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                />
                <div className="absolute top-4 left-4 bg-aura-black/80 backdrop-blur px-3 py-1 text-xs uppercase tracking-widest text-aura-gold">
                  {post.category}
                </div>
              </div>
              <div className="p-8">
                <span className="text-xs text-gray-500 mb-3 block">{post.date}</span>
                <h2 className="text-xl font-heading text-white mb-4 group-hover:text-aura-gold transition-colors line-clamp-2">
                  {post.title}
                </h2>
                <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-3">
                  {post.excerpt}
                </p>
                <Link to="#" className="inline-flex items-center text-sm text-aura-gold uppercase tracking-widest font-semibold pb-1 border-b border-aura-gold/30 hover:border-aura-gold transition-colors">
                  Read Article <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </article>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <button className="btn-secondary">Load More</button>
        </div>
      </div>
    </div>
  );
};

export default Blog;
