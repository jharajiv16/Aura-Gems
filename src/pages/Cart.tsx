import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Cart = () => {
  // Mock Data
  const cartItems = [
    { id: 1, name: "Magic Purple", crystal: "Amethyst", price: 35, quantity: 2, size: "Medium", img: "/amethyst_bracelet.png" },
    { id: 2, name: "Money Grabber", crystal: "Tiger Eye", price: 40, quantity: 1, size: "Small", img: "/tigereye_bracelet.png" }
  ];

  return (
    <div className="min-h-screen bg-neo-bg pt-28 pb-32 border-x-8 border-neo-black max-w-screen-2xl mx-auto">
      <div className="container mx-auto px-4 md:px-8">
        
        <h1 className="text-6xl md:text-8xl font-heading font-black mb-12 uppercase drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] text-white inline-block bg-neo-pink border-4 border-neo-black px-6 py-2 transform -rotate-1">
          YOUR BAG
        </h1>

        <div className="flex flex-col lg:flex-row gap-8">
          
          {/* Items List */}
          <div className="lg:w-2/3 space-y-6">
            {cartItems.map((item) => (
              <motion.div 
                key={item.id} 
                className="bg-white border-4 border-neo-black shadow-[6px_6px_0px_rgba(0,0,0,1)] rounded-2xl p-4 md:p-6 flex flex-col md:flex-row items-center relative overflow-hidden group"
              >
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-32 h-32 object-cover bg-neo-lime border-4 border-neo-black rounded-xl mb-4 md:mb-0 md:mr-6"
                  onError={(e) => { (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/cart/400/400'; }}
                />
                
                <div className="flex-grow text-center md:text-left">
                  <h3 className="text-3xl font-heading font-black uppercase tracking-tight">{item.name}</h3>
                  <p className="text-gray-500 font-bold mb-4">{item.size} • {item.crystal}</p>
                  
                  <div className="flex items-center justify-center md:justify-start space-x-4">
                     <div className="flex items-center border-4 border-neo-black rounded-xl overflow-hidden bg-neo-bg font-bold">
                        <button className="px-3 py-1 hover:bg-neo-yellow border-r-4 border-neo-black transition-colors"><Minus size={20} strokeWidth={3}/></button>
                        <span className="w-10 text-center">{item.quantity}</span>
                        <button className="px-3 py-1 hover:bg-neo-lime border-l-4 border-neo-black transition-colors"><Plus size={20} strokeWidth={3} /></button>
                     </div>
                     <button className="text-neo-orange hover:text-white hover:bg-neo-orange border-2 border-transparent hover:border-neo-black p-2 rounded-xl transition-all">
                       <Trash2 size={24} />
                     </button>
                  </div>
                </div>
                
                <div className="mt-4 md:mt-0 md:text-right">
                  <span className="text-4xl font-black bg-neo-yellow px-3 py-1 border-4 border-neo-black rounded-xl shadow-[4px_4px_0px_rgba(0,0,0,1)] inline-block transform rotate-3">
                    ${item.price * item.quantity}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Checkout Summary */}
          <div className="lg:w-1/3">
            <div className="bg-neo-blue border-4 border-neo-black shadow-[8px_8px_0px_rgba(0,0,0,1)] rounded-3xl p-8 sticky top-32 text-white">
              <h2 className="text-4xl font-heading font-black mb-8 border-b-4 border-neo-black pb-4 uppercase">The Damage</h2>
              
              <div className="space-y-4 font-bold text-xl mb-8">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>$110.00</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-neo-yellow">FREE</span>
                </div>
              </div>
              
              <div className="border-t-4 border-neo-black pt-6 mb-8 flex justify-between items-end">
                <span className="text-2xl font-black uppercase">Total</span>
                <span className="text-5xl font-black bg-white text-neo-black px-4 py-2 border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)] transform -rotate-2">
                  $110
                </span>
              </div>
              
              <Link to="/checkout" className="neo-btn w-full flex items-center justify-center text-xl bg-neo-pink text-white hover:bg-white hover:text-neo-pink">
                CHECKOUT <ArrowRight className="ml-2" strokeWidth={3} />
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Cart;
