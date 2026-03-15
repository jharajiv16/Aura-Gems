import { Heart, Sparkles, ShieldCheck } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="bg-aura-black text-aura-light min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        
        {/* Header Section */}
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-6">Our <span className="text-aura-gold">Story</span></h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            At Aura Gems, we believe that the earth holds profound restorative power. Our mission is to bridge the gap between spiritual wellness and luxury aesthetic.
          </p>
        </div>

        {/* Content Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
          <div className="aspect-square bg-aura-dark border border-aura-gold/20 flex flex-col items-center justify-center p-10 relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-aura-purple/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <Sparkles size={48} className="text-aura-gold mb-6" />
            <h3 className="text-2xl font-heading text-white mb-4 text-center">The Beginning</h3>
            <p className="text-gray-400 text-center text-sm leading-relaxed">
              Founded by spiritual practitioners, Aura Gems began with a simple desire: to create healing tools that didn't compromise on beauty. Every stone is hand-selected from ethical mines worldwide.
            </p>
          </div>
          
          <div className="space-y-6">
            <h2 className="text-3xl font-heading text-white">Ethically Sourced, <span className="text-aura-gold italic">Spiritually Charged</span></h2>
            <p className="text-gray-400 leading-relaxed">
              Unlike mass-produced jewelry, every gemstone we use is strictly 100% natural, untreated, and unheated. This preserves their original vibrational frequencies.
            </p>
            <p className="text-gray-400 leading-relaxed">
              Before shipping, each piece undergoes a rigorous cleansing ritual utilizing Peruvian Palo Santo and Tibetan sound bowls to ensure you receive pure, untethered energy.
            </p>
          </div>
        </div>

        {/* Values Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center pt-16 border-t border-aura-gold/10">
          <div className="p-6">
            <ShieldCheck size={36} className="text-aura-gold mx-auto mb-4" />
            <h3 className="text-xl font-heading text-white mb-3">Authenticity</h3>
            <p className="text-gray-400 text-sm">Certified genuine crystals. No glass, no resin, no synthetic dyes.</p>
          </div>
          <div className="p-6 border-y md:border-y-0 md:border-x border-aura-gold/10">
            <Heart size={36} className="text-aura-gold mx-auto mb-4" />
            <h3 className="text-xl font-heading text-white mb-3">Fair Trade</h3>
            <p className="text-gray-400 text-sm">We partner directly with artisanal miners who prioritize safe working conditions.</p>
          </div>
          <div className="p-6">
            <Sparkles size={36} className="text-aura-gold mx-auto mb-4" />
            <h3 className="text-xl font-heading text-white mb-3">Craftsmanship</h3>
            <p className="text-gray-400 text-sm">Strung on triple-core Korean stretch cord and accented with 18k gold vermeil.</p>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutUs;
