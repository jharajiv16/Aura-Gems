import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ShieldCheck, Gem, Sparkles, Truck } from 'lucide-react';

const Home = () => {
  return (
    <div className="bg-aura-black text-aura-light min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-aura-black/90 via-aura-black/60 to-transparent z-10" />
          <img 
            src="/hero_banner.png" 
            alt="Luxury Gemstone Bracelets" 
            className="w-full h-full object-cover object-center"
          />
        </div>
        
        <div className="container mx-auto px-4 md:px-8 relative z-20">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-white leading-tight mb-6">
              Empower Your <span className="text-aura-gold italic">Aura</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-300 mb-10 max-w-lg leading-relaxed">
              Discover certified, ethically sourced gemstone bracelets designed to elevate your style and align your energy.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
              <Link to="/shop" className="btn-primary text-center">
                Shop Collection
              </Link>
              <Link to="/about" className="btn-secondary text-center">
                Our Story
              </Link>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center"
        >
          <span className="text-xs uppercase tracking-[0.2em] text-aura-gold mb-2">Scroll</span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-aura-gold to-transparent" />
        </motion.div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-[#0d0d0d]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <Gem size={32} />, title: "100% Natural", desc: "Certified, untreated genuine gemstones from ethical sources." },
              { icon: <Sparkles size={32} />, title: "Spiritually Cleansed", desc: "Every piece is cleansed with sage and sound bowls before shipping." },
              { icon: <ShieldCheck size={32} />, title: "Premium Quality", desc: "Crafted with high-grade elastics and 18k gold vermeil accents." },
              { icon: <Truck size={32} />, title: "Global Shipping", desc: "Insured, trackable delivery directly to your doorstep worldwide." }
            ].map((benefit, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="flex flex-col items-center text-center p-6 border border-aura-gold/10 hover:border-aura-gold/30 transition-colors bg-aura-black"
              >
                <div className="text-aura-gold mb-6">{benefit.icon}</div>
                <h3 className="text-xl font-heading text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-400 text-sm">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-32 relative">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-16">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
                Curated For <span className="text-aura-gold">You</span>
              </h2>
              <p className="text-gray-400">Our most sought-after pieces, handpicked for their exceptional energy and striking aesthetics.</p>
            </div>
            <Link to="/shop" className="hidden md:block text-aura-gold uppercase tracking-widest text-sm hover:text-white transition-colors pb-2 border-b border-aura-gold/30 hover:border-white">
              View All Products
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Product 1 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] bg-aura-dark overflow-hidden mb-6 relative">
                <img src="/amethyst_bracelet.png" alt="Amethyst Intuition Bracelet" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-aura-black text-white px-8 py-3 uppercase tracking-wider text-sm">Quick View</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-heading text-white mb-1 group-hover:text-aura-gold transition-colors">Amethyst Intuition</h3>
                  <p className="text-sm text-gray-500">Healing & Clarity</p>
                </div>
                <span className="text-lg text-white">₹2,499</span>
              </div>
            </motion.div>

            {/* Product 2 */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] bg-aura-dark overflow-hidden mb-6 relative">
                <img src="/tigereye_bracelet.png" alt="Tiger Eye Wealth Bracelet" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="bg-aura-black text-white px-8 py-3 uppercase tracking-wider text-sm">Quick View</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-heading text-white mb-1 group-hover:text-aura-gold transition-colors">Supreme Tiger Eye</h3>
                  <p className="text-sm text-gray-500">Wealth & Protection</p>
                </div>
                <span className="text-lg text-white">₹1,999</span>
              </div>
            </motion.div>

            {/* Product 3 (Placeholder) */}
            <motion.div 
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/5] bg-aura-dark overflow-hidden mb-6 relative">
                <div className="w-full h-full bg-gradient-to-br from-aura-purple/20 to-aura-black flex items-center justify-center text-aura-gold border border-aura-gold/20">
                  <span className="uppercase tracking-widest text-sm">Rose Quartz (Coming Soon)</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-heading text-white mb-1 group-hover:text-aura-gold transition-colors">Rose Quartz Love</h3>
                  <p className="text-sm text-gray-500">Love & Harmony</p>
                </div>
                <span className="text-lg text-white">₹2,199</span>
              </div>
            </motion.div>
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <Link to="/shop" className="btn-secondary inline-block">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-aura-dark relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-aura-purple/5 blur-[150px] rounded-full point-events-none" />
        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-heading font-bold text-white mb-4">Spiritual <span className="text-aura-gold">Transformations</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto">Hear from our community about their experiences with Aura Gems.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { text: "The Tiger Eye bracelet absolutely changed my approach to business. I feel so much more grounded and confident in meetings.", author: "Priya S.", location: "Mumbai" },
              { text: "Stunning quality. You can literally feel the cool, heavy energy of the amethyst when you put it on. Will be buying more.", author: "Rahul M.", location: "Delhi" },
              { text: "I bought the Rose Quartz bundle for my wedding day. The packaging was incredibly luxurious and the stones are perfect.", author: "Ananya K.", location: "Bangalore" }
            ].map((review, idx) => (
              <div key={idx} className="bg-aura-black p-10 border border-aura-gold/10 relative">
                <div className="text-aura-gold text-4xl font-serif absolute top-6 left-6 opacity-20">"</div>
                <p className="text-gray-300 italic mb-8 relative z-10">"{review.text}"</p>
                <div className="flex items-center">
                  <div className="w-10 h-10 rounded-full bg-aura-dark border border-aura-gold/30 flex items-center justify-center text-aura-gold font-heading mr-4">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-white text-sm font-semibold tracking-wider">{review.author}</h4>
                    <span className="text-gray-500 text-xs">{review.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
