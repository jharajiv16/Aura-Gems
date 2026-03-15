import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Sparkles, Frown } from 'lucide-react';

const CATEGORIES = ["ALL", "HEALING", "WEALTH", "LOVE", "ZODIAC", "TOWERS"];

const MOCK_PRODUCTS = [
  { id: 1, name: "Magic Purple", crystal: "Amethyst", price: 35, category: "HEALING", img: "/amethyst_bracelet.png", color: "bg-neo-lime" },
  { id: 2, name: "Money Grabber", crystal: "Tiger Eye", price: 40, category: "WEALTH", img: "/tigereye_bracelet.png", color: "bg-neo-blue" },
  { id: 3, name: "Green Cash", crystal: "Aventurine", price: 30, category: "WEALTH", img: "https://picsum.photos/seed/c/500/500", color: "bg-neo-pink" },
  { id: 4, name: "Clear Mind", crystal: "Clear Quartz", price: 28, category: "HEALING", img: "https://picsum.photos/seed/d/500/500", color: "bg-neo-yellow" },
  { id: 5, name: "Lover Boy", crystal: "Rose Quartz", price: 35, category: "LOVE", img: "https://picsum.photos/seed/e/500/500", color: "bg-neo-orange" },
  { id: 6, name: "Scorpio Sting", crystal: "Obsidian", price: 45, category: "ZODIAC", img: "https://picsum.photos/seed/f/500/500", color: "bg-white" },
  { id: 7, name: "Love Beacon", crystal: "Rose Quartz Tower", price: 65, category: "TOWERS", img: "/rosequartz_tower.png", color: "bg-neo-pink" },
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredProducts = activeCategory === "ALL" 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-neo-bg text-neo-black border-x-8 border-neo-black max-w-screen-2xl mx-auto pb-32">
      
      {/* Header */}
      <div className="bg-neo-pink border-b-8 border-neo-black pt-24 pb-16 px-4 text-center pattern-dots-sm">
        <h1 className="text-7xl md:text-9xl font-heading font-black text-white drop-shadow-[6px_6px_0px_rgba(0,0,0,1)] uppercase tracking-tight transform -rotate-1 inline-block mb-4">
          THE STORE
        </h1>
        <p className="text-2xl font-bold bg-white inline-block px-6 py-2 border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)] transform rotate-2">
          Drop your cash, raise your vibe.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-8 mt-12">
        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-16 justify-center">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`font-heading font-black text-xl px-8 py-3 rounded-full border-4 border-neo-black transition-all ${
                activeCategory === category 
                ? 'bg-neo-yellow text-neo-black shadow-[0px_0px_0px_rgba(0,0,0,1)] translate-y-1' 
                : 'bg-white text-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)]'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Grid */}
        <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          <AnimatePresence>
            {filteredProducts.map((product) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.3 }}
                key={product.id}
              >
                <Link to={`/product/${product.id}`} className="block block group">
                  <div className={`neo-box ${product.color} p-3 border-4 transition-transform group-hover:-translate-y-2`}>
                    
                    {/* Image Area */}
                    <div className="bg-white rounded-xl border-4 border-neo-black overflow-hidden mb-4 relative">
                      <img 
                        src={product.img} 
                        alt={product.name} 
                        className="w-full aspect-square object-cover" 
                      />
                      <div className="absolute top-2 right-2 bg-neo-yellow border-2 border-neo-black rounded-full p-2 translate-x-10 group-hover:translate-x-0 transition-transform shadow-neo font-bold">
                        <Sparkles size={16} />
                      </div>
                    </div>
                    
                    {/* Info Area */}
                    <div className="bg-white p-4 rounded-xl border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)] relative overflow-hidden text-center">
                      <div className="absolute top-0 right-0 bg-neo-black text-white font-black px-3 py-1 text-lg rounded-bl-xl z-10">
                        ${product.price}
                      </div>
                      <h3 className="text-2xl font-heading font-black uppercase mt-4 mb-1">{product.name}</h3>
                      <p className="font-bold text-gray-700">{product.crystal}</p>
                      
                      <button className="w-full mt-4 border-2 border-neo-black bg-neo-lime text-neo-black font-black py-2 rounded-xl shadow-[2px_2px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all uppercase">
                        Grab It
                      </button>
                    </div>

                  </div>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-24 neo-box bg-white border-4 border-neo-black mt-8">
            <Frown size={64} className="mx-auto text-neo-pink mb-4" />
            <h2 className="text-4xl font-heading font-black mb-2">SOLD OUT LMAO</h2>
            <p className="text-xl font-bold">Try another category, we empty over here.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;
