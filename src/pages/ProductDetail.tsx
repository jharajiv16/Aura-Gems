import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ShieldCheck, Truck, Plus, Minus, Heart } from 'lucide-react';

const ProductDetail = () => {
  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState('Medium');
  
  // Mock Data
  const product = {
    name: 'Magic Purple',
    crystal: 'Amethyst',
    price: 35,
    desc: "Literally the most calming rock you'll ever put on your wrist. Major main character energy. Wear this when you need to chill out or when you're trying to manifest some good vibes.",
    vibe_checks: [
      "No Bad Juju", "Protects your peace", "Helps you sleep (no cap)"
    ],
    category: "HEALING"
  };

  const isTower = product.category === 'TOWERS';
  const sizeOptions = isTower ? ['Mini', 'Chunky', 'Mega'] : ['Small', 'Medium', 'Large'];

  return (
    <div className="bg-neo-bg text-neo-black min-h-screen pt-24 pb-32 border-x-8 border-neo-black max-w-screen-2xl mx-auto pattern-dots-sm">
      <div className="container mx-auto px-4 md:px-8">
        
        <div className="bg-white border-4 border-neo-black shadow-[8px_8px_0px_rgba(0,0,0,1)] rounded-3xl overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left: Image */}
          <div className="lg:w-1/2 p-8 bg-neo-lime border-b-4 lg:border-b-0 lg:border-r-4 border-neo-black flex items-center justify-center">
             <motion.img 
              initial={{ scale: 0.9, rotate: -5 }} animate={{ scale: 1, rotate: 0 }}
              src="/amethyst_bracelet.png" alt="Product" 
              className="w-full max-w-md aspect-square object-cover rounded-2xl border-4 border-neo-black shadow-neo bg-white"
              onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/amethyst/600/600'; }}
            />
          </div>

          {/* Right: Info */}
          <div className="lg:w-1/2 p-8 lg:p-12">
            <div className="flex items-center space-x-2 text-neo-orange mb-4">
               <Star size={24} fill="currentColor" />
               <Star size={24} fill="currentColor" />
               <Star size={24} fill="currentColor" />
               <Star size={24} fill="currentColor" />
               <Star size={24} fill="currentColor" />
               <span className="text-neo-black font-bold ml-2 border-2 border-neo-black rounded-full px-2 text-sm bg-neo-orange text-white">420 Reviews</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-heading font-black uppercase mb-2">{product.name}</h1>
            <p className="text-2xl font-bold text-gray-600 mb-6">{product.crystal}</p>

            <div className="mb-8 pl-4 border-l-8 border-neo-pink">
              <p className="text-xl font-bold leading-relaxed">{product.desc}</p>
            </div>

            <div className="flex items-end mb-8">
              <span className="text-6xl font-black bg-neo-yellow px-4 border-4 border-neo-black rounded-xl shadow-neo transform -rotate-2">${product.price}</span>
            </div>

            {/* Selectors */}
            <div className="mb-8">
              <h3 className="font-heading font-black text-xl mb-4 uppercase">{isTower ? 'TOWER SIZE' : 'WRIST SIZE'}</h3>
              <div className="flex flex-wrap gap-4">
                {sizeOptions.map(s => (
                  <button 
                    key={s} onClick={() => setSize(s)}
                    className={`font-bold py-3 px-6 rounded-xl border-4 border-neo-black transition-all ${size === s ? 'bg-neo-blue text-white shadow-none translate-y-1' : 'bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-8 flex items-center space-x-6">
               <div className="flex items-center border-4 border-neo-black rounded-xl overflow-hidden shadow-[4px_4px_0px_rgba(0,0,0,1)] bg-white">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-4 bg-neo-bg hover:bg-neo-yellow transition-colors border-r-4 border-neo-black">
                    <Minus size={24} strokeWidth={3} />
                  </button>
                  <span className="w-16 text-center font-black text-2xl">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="p-4 bg-neo-bg hover:bg-neo-lime transition-colors border-l-4 border-neo-black">
                    <Plus size={24} strokeWidth={3} />
                  </button>
               </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-4 mb-12">
              <button className="flex-1 neo-btn text-2xl bg-neo-pink text-white hover:bg-neo-black uppercase">
                Add To Bag
              </button>
              <button className="w-16 flex items-center justify-center neo-btn-secondary bg-white text-neo-pink hover:bg-neo-pink hover:text-white">
                <Heart size={28} strokeWidth={3} />
              </button>
            </div>

            {/* Vibe Checks */}
            <div className="grid grid-cols-2 gap-4">
               <div className="flex items-center p-4 bg-neo-orange/20 border-2 border-neo-black rounded-xl">
                 <ShieldCheck className="mr-3 text-neo-orange" size={28} />
                 <span className="font-bold text-sm">Real Rocks Only</span>
               </div>
               <div className="flex items-center p-4 bg-neo-blue/20 border-2 border-neo-black rounded-xl">
                 <Truck className="mr-3 text-neo-blue" size={28} />
                 <span className="font-bold text-sm">Free Ship &gt; $50</span>
               </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetail;
