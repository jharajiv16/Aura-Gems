import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Zap, Heart, Sparkles, Smile } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-neo-bg text-neo-black min-h-screen font-sans border-x-8 border-neo-black max-w-screen-2xl mx-auto">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden border-b-8 border-neo-black bg-neo-lime pt-32 pb-20">
        <div className="container mx-auto px-4 md:px-8 relative z-20 flex flex-col md:flex-row items-center gap-12">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, type: "spring", bounce: 0.5 }}
            className="flex-1 text-center md:text-left"
          >
            <div className="inline-block bg-neo-yellow border-4 border-neo-black px-6 py-2 rounded-full mb-8 shadow-neo -rotate-2 transform">
              <span className="font-bold text-lg tracking-widest uppercase flex items-center">
                <Sparkles className="mr-2" size={20} /> New Drop Live
              </span>
            </div>
            
            <h1 className="text-6xl md:text-8xl font-heading font-black leading-[1.1] mb-6 drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] text-white">
              VIBE <br/><span className="text-neo-pink">HIGHER.</span>
            </h1>
            <p className="text-xl md:text-2xl font-bold bg-white text-neo-black inline-block px-4 py-2 border-4 border-neo-black shadow-neo mb-10 transform rotate-1">
              Main character energy, delivered.
            </p>
            
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
              <Link to="/shop" className="neo-btn text-xl text-center bg-neo-pink text-white hover:bg-neo-blue">
                SHOP THE LORE
              </Link>
              <Link to="/about" className="neo-btn-secondary text-xl text-center">
                Spill The Tea
              </Link>
            </div>
          </motion.div>

          {/* Hero Image */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.7, type: "spring", bounce: 0.6 }}
            className="flex-1 relative w-full max-w-lg"
          >
            <div className="neo-box bg-neo-blue p-2 transform rotate-2 hover:rotate-0 transition-transform duration-300">
              <img 
                src="/hero_banner.png" 
                alt="Colorful Gemstone Bracelets" 
                className="w-full h-auto rounded-xl border-4 border-neo-black"
                // Fallback style if graphic not present
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/gem/600/600';
                }}
              />
              <div className="absolute -bottom-6 -right-6 bg-neo-yellow border-4 border-neo-black rounded-full p-4 shadow-neo animate-bounce">
                <Smile size={48} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Vibe Check Section */}
      <section className="py-24 border-b-8 border-neo-black bg-neo-pink pattern-dots">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-heading font-black text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] inline-block transform -rotate-2">
              THE VIBE CHECK
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <Zap size={48} />, title: "No Cap", desc: "100% actual rocks. Earth made it, we string it.", color: "bg-neo-yellow" },
              { icon: <Sparkles size={48} />, title: "Cleansed", desc: "Sage’d and sound-bowled so no bad juju sneaks in.", color: "bg-neo-blue" },
              { icon: <Heart size={48} />, title: "Sturdy", desc: "Built tough. Wear it to the rave, it won't snap.", color: "bg-neo-lime" },
              { icon: <Smile size={48} />, title: "Free Ship", desc: "Free shipping because paying for delivery is cringe.", color: "bg-white" }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                whileHover={{ y: -10, rotate: 2 }}
                className={`neo-box ${benefit.color} p-8 text-center border-4`}
              >
                <div className="inline-block bg-white p-4 rounded-full border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-6">
                  {benefit.icon}
                </div>
                <h3 className="text-2xl font-heading font-black mb-4 uppercase">{benefit.title}</h3>
                <p className="font-bold text-lg">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Trending Drops */}
      <section className="py-24 bg-neo-bg">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b-8 border-neo-black pb-8">
            <div>
              <h2 className="text-6xl font-heading font-black text-neo-black">
                TRENDING <span className="text-neo-orange">DROPS</span>
              </h2>
            </div>
            <Link to="/shop" className="neo-btn-secondary mt-6 md:mt-0 text-xl inline-block bg-neo-yellow">
              SEE ALL ✦
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {/* Product 1 */}
            <motion.div whileHover={{ y: -10 }} className="neo-box bg-neo-lime p-4 border-4">
              <div className="bg-white rounded-xl border-4 border-neo-black overflow-hidden mb-6 relative group">
                <img 
                  src="/amethyst_bracelet.png" 
                  alt="Lucky Purple" 
                  className="w-full aspect-square object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/a/500/500'; }}
                />
                <div className="absolute inset-0 bg-neo-pink/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="neo-btn bg-white">QUICK LOOK</span>
                </div>
              </div>
              <div className="flex justify-between items-start bg-white p-4 rounded-xl border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div>
                  <h3 className="text-2xl font-heading font-black uppercase">Magic Purple</h3>
                  <p className="font-bold text-neo-pink">Amethyst (Calm)</p>
                </div>
                <span className="text-2xl font-black bg-neo-yellow px-3 border-2 border-neo-black rounded-lg transform rotate-3">$35</span>
              </div>
            </motion.div>

            {/* Product 2 */}
            <motion.div whileHover={{ y: -10 }} className="neo-box bg-neo-blue p-4 border-4">
              <div className="bg-white rounded-xl border-4 border-neo-black overflow-hidden mb-6 relative group">
                <img 
                  src="/tigereye_bracelet.png" 
                  alt="Tiger Eye" 
                  className="w-full aspect-square object-cover"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/b/500/500'; }}
                />
                <div className="absolute inset-0 bg-neo-yellow/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="neo-btn bg-white">QUICK LOOK</span>
                </div>
              </div>
              <div className="flex justify-between items-start bg-white p-4 rounded-xl border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div>
                  <h3 className="text-2xl font-heading font-black uppercase">Money Grabbber</h3>
                  <p className="font-bold text-neo-blue">Tiger Eye (Wealth)</p>
                </div>
                <span className="text-2xl font-black bg-neo-lime px-3 border-2 border-neo-black rounded-lg transform -rotate-3">$40</span>
              </div>
            </motion.div>

            {/* Product 3 */}
            <motion.div whileHover={{ y: -10 }} className="neo-box bg-neo-orange p-4 border-4">
              <div className="bg-white rounded-xl border-4 border-neo-black overflow-hidden mb-6 relative group flex items-center justify-center aspect-square bg-gradient-to-br from-neo-pink to-neo-yellow">
                <h3 className="text-4xl font-black text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] transform -rotate-12">SOON.</h3>
              </div>
              <div className="flex justify-between items-start bg-white p-4 rounded-xl border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)]">
                <div>
                  <h3 className="text-2xl font-heading font-black uppercase">Lover Boy</h3>
                  <p className="font-bold text-neo-orange">Rose Quartz</p>
                </div>
                <span className="text-2xl font-black bg-white px-3 border-2 border-neo-black rounded-lg transform rotate-6">???</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      
      {/* Big Marquee Divider */}
      <div className="bg-neo-black text-neo-lime py-6 border-y-8 border-neo-black overflow-hidden">
        <div className="animate-marquee whitespace-nowrap font-heading font-black text-5xl">
          {[...Array(6)].map((_, i) => (
             <span key={i} className="mx-6">PROTECT YOUR PEACE ✦ BUY THE ROCKS ✦</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;
