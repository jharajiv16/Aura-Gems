import { motion } from 'framer-motion';
import { Sparkles, Zap, Heart } from 'lucide-react';

const AboutUs = () => {
  return (
    <div className="bg-neo-bg text-neo-black min-h-screen pt-24 pb-32 border-x-8 border-neo-black max-w-screen-2xl mx-auto pattern-dots-sm">
      <div className="container mx-auto px-4 md:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-7xl md:text-9xl font-heading font-black text-white drop-shadow-[5px_5px_0px_rgba(0,0,0,1)] uppercase transform -rotate-2 inline-block mb-4">
            THE LORE
          </h1>
          <p className="text-2xl font-bold bg-neo-yellow inline-block px-6 py-2 border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)] transform rotate-1">
            How we started fixing the vibes
          </p>
        </div>

        {/* Story Section */}
        <div className="flex flex-col md:flex-row gap-8 mb-24">
          <motion.div className="flex-1 neo-box bg-neo-lime p-8 md:p-12 border-4">
            <h2 className="text-4xl font-heading font-black uppercase mb-6 drop-shadow-[2px_2px_0px_rgba(255,255,255,1)]">Wait, why are we here?</h2>
            <div className="text-xl font-bold space-y-6 leading-relaxed">
              <p>
                Basically, the vibes were off. We looked around at all the crystal girlies and spirituality dudes, and all the gear looked like it belonged in a grandma's attic. 
              </p>
              <p>
                We wanted actual, real, Earth-made magic rocks, but we wanted them to look <span className="text-white bg-neo-black px-2 py-1 transform -rotate-2 inline-block shadow-[2px_2px_0px_rgba(255,255,255,1)]">SICK</span>. 
              </p>
              <p>
                So, Aura Gems was born. Loud colors, thick borders, neo-brutalist aesthetics, and absolutely zero cap about our sourcing.
              </p>
            </div>
          </motion.div>
          
          <div className="flex-1 grid grid-cols-2 gap-4">
            <div className="bg-neo-pink border-4 border-neo-black rounded-3xl shadow-[6px_6px_0px_rgba(0,0,0,1)] flex items-center justify-center aspect-square transform -rotate-2 hover:rotate-0 transition-all">
              <Sparkles size={80} className="text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
            </div>
            <div className="bg-neo-blue border-4 border-neo-black rounded-3xl shadow-[6px_6px_0px_rgba(0,0,0,1)] flex items-center justify-center aspect-square transform rotate-3 hover:rotate-0 transition-all translate-y-8">
              <Zap size={80} className="text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
            </div>
          </div>
        </div>

        {/* Pillars */}
        <h2 className="text-5xl font-heading font-black uppercase mb-12 text-center drop-shadow-[3px_3px_0px_rgba(255,255,255,1)]">Our Holy Trinity</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "No Cap Sourcing", desc: "No glass. No plastic. We literally dig this stuff out (well, we pay ethical miners to do it).", color: "bg-white", icon: <Heart className="mb-4 text-neo-pink" size={48} /> },
            { title: "Pre-Cleansed", desc: "We hit every piece with the singing bowl and sage combo before shipping. Zero cursed items.", color: "bg-neo-yellow", icon: <Sparkles className="mb-4 text-neo-blue" size={48} /> },
            { title: "Indestructible", desc: "Crafted with that heavy duty elastic. Survive the mosh pit, survive the breakup.", color: "bg-neo-orange", icon: <Zap className="mb-4 text-white drop-shadow-[1px_1px_0px_rgba(0,0,0,1)]" size={48} /> }
          ].map((v, i) => (
             <div key={i} className={`neo-box ${v.color} p-8 border-4 text-center hover:-translate-y-2 transition-transform`}>
               <div className="flex justify-center">{v.icon}</div>
               <h3 className="text-2xl font-heading font-black uppercase mb-4">{v.title}</h3>
               <p className="font-bold text-lg">{v.desc}</p>
             </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default AboutUs;
