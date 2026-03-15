import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Filter, ChevronDown } from 'lucide-react';

const CATEGORIES = ["All", "Natural", "Zodiac", "Healing", "Wealth", "Custom"];

const MOCK_PRODUCTS = [
  { id: 1, name: "Amethyst Intuition", category: "Healing", price: 2499, image: "/amethyst_bracelet.png", desc: "Healing & Clarity" },
  { id: 2, name: "Supreme Tiger Eye", category: "Wealth", price: 1999, image: "/tigereye_bracelet.png", desc: "Wealth & Protection" },
  { id: 3, name: "Rose Quartz Love", category: "Natural", price: 2199, image: "/amethyst_bracelet.png", desc: "Love & Harmony" }, // placeholder
  { id: 4, name: "Leo Zodiac Onyx", category: "Zodiac", price: 2599, image: "/tigereye_bracelet.png", desc: "Strength & Power" }, // placeholder
  { id: 5, name: "Clear Quartz Master", category: "Healing", price: 1899, image: "/amethyst_bracelet.png", desc: "Master Healer" }, // placeholder
  { id: 6, name: "Green Jade Fortune", category: "Wealth", price: 2899, image: "/tigereye_bracelet.png", desc: "Good Luck & Prosperity" } // placeholder
];

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const filteredProducts = activeCategory === "All" 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.category === activeCategory);

  return (
    <div className="bg-aura-black text-aura-light min-h-screen pt-24 pb-32">
      {/* Header */}
      <div className="container mx-auto px-4 md:px-8 mb-12 text-center md:text-left">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
          The <span className="text-aura-gold">Collection</span>
        </h1>
        <p className="text-gray-400 max-w-2xl text-lg">
          Explore our complete range of certified natural gemstone bracelets, crafted to elevate your spirit and style.
        </p>
      </div>

      <div className="container mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row gap-8">
          
          {/* Sidebar Filters (Desktop) & Collapsible (Mobile) */}
          <div className="w-full md:w-64 shrink-0">
            <button 
              className="md:hidden w-full flex items-center justify-between bg-aura-dark p-4 border border-aura-gold/20 text-aura-gold font-heading"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <span className="flex items-center"><Filter size={18} className="mr-2" /> Filter By Category</span>
              <ChevronDown size={18} className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>

            <div className={`md:block mt-4 md:mt-0 ${isFilterOpen ? 'block' : 'hidden'}`}>
              <div className="bg-aura-dark p-6 border border-aura-gold/10">
                <h3 className="text-white font-heading text-lg mb-6 uppercase tracking-wider hidden md:block">Categories</h3>
                <ul className="space-y-4">
                  {CATEGORIES.map(category => (
                    <li key={category}>
                      <button 
                        onClick={() => setActiveCategory(category)}
                        className={`text-left w-full transition-colors ${
                          activeCategory === category ? 'text-aura-gold font-semibold' : 'text-gray-400 hover:text-white'
                        }`}
                      >
                        {category} {category !== "All" && "Bracelets"}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="flex-grow">
            {/* Active Filter Pill */}
            <div className="mb-6 flex items-center text-sm text-gray-500">
              Showing: <span className="ml-2 text-aura-gold bg-aura-gold/10 px-3 py-1 rounded-full">{activeCategory}</span>
              <span className="ml-auto text-xs uppercase tracking-widest">{filteredProducts.length} Results</span>
            </div>

            <motion.div 
              layout
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8"
            >
              <AnimatePresence>
                {filteredProducts.map(product => (
                  <motion.div
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    key={product.id}
                    className="group"
                  >
                    <Link to={`/product/${product.id}`} className="block">
                      <div className="aspect-[4/5] bg-aura-dark overflow-hidden mb-4 relative border border-aura-gold/5 group-hover:border-aura-gold/30 transition-colors">
                        <img 
                          src={product.image} 
                          alt={product.name} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-aura-black/80 backdrop-blur text-white text-xs uppercase tracking-widest px-3 py-1">
                            {product.category}
                          </span>
                        </div>
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-aura-black/90 to-transparent p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center">
                          <span className="text-aura-gold uppercase tracking-widest text-sm font-semibold hover:text-white transition-colors">View Details</span>
                        </div>
                      </div>
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-lg font-heading text-white mb-1 group-hover:text-aura-gold transition-colors">{product.name}</h3>
                          <p className="text-xs text-gray-500">{product.desc}</p>
                        </div>
                        <span className="text-white border-b border-aura-gold/30 pb-1">₹{product.price}</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>

            {filteredProducts.length === 0 && (
              <div className="py-20 text-center text-gray-500">
                <p>No products found in this category.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;
