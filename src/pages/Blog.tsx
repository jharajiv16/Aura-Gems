import { Link } from 'react-router-dom';
import { Coffee, ArrowRight } from 'lucide-react';

const Blog = () => {
  const posts = [
    { id: 1, title: "Is retrograde ruining your life, or is it just you?", category: "Truth Bombs", date: "Oct 12", color: "bg-neo-pink" },
    { id: 2, title: "Top 5 crystals to manifest that text back", category: "Manifesting", date: "Oct 09", color: "bg-neo-lime" },
    { id: 3, title: "Why your 'lucky' shirt is actually cursed", category: "Energy", date: "Oct 04", color: "bg-neo-blue" },
    { id: 4, title: "Tiger Eye vs. your dwindling bank account", category: "Wealth", date: "Sep 28", color: "bg-neo-yellow" },
  ];

  return (
    <div className="min-h-screen bg-neo-bg pt-28 pb-32 border-x-8 border-neo-black max-w-screen-2xl mx-auto pattern-dots">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="flex items-center justify-center space-x-6 mb-16">
          <Coffee size={64} className="text-neo-black transform -rotate-12 drop-shadow-[4px_4px_0px_rgba(255,255,255,1)]" />
          <h1 className="text-6xl md:text-8xl font-heading font-black uppercase text-white drop-shadow-[5px_5px_0px_rgba(0,0,0,1)]">
            THE TEA
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
             <Link key={post.id} to={`#`} className={`neo-box ${post.color} p-8 border-4 group hover:scale-[1.02] transition-transform`}>
               <div className="flex justify-between items-start mb-12">
                 <span className="font-black uppercase bg-white px-3 py-1 border-2 border-neo-black rounded-lg shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                   {post.category}
                 </span>
                 <span className="font-bold border-2 border-neo-black bg-neo-black text-white px-3 py-1 rounded-lg">
                   {post.date}
                 </span>
               </div>
               
               <h2 className="text-4xl font-heading font-black mb-6 leading-tight group-hover:underline decoration-4 underline-offset-4">
                 {post.title}
               </h2>
               
               <div className="flex items-center font-bold text-xl mt-8">
                 READ MORE <ArrowRight className="ml-2 group-hover:translate-x-2 transition-transform" />
               </div>
             </Link>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Blog;
