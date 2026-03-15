import { useState } from 'react';
import { motion } from 'framer-motion';
import { CreditCard, CheckCircle, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const [method, setMethod] = useState('card');

  return (
    <div className="min-h-screen bg-neo-bg pt-28 pb-32 border-x-8 border-neo-black max-w-screen-2xl mx-auto pattern-dots">
      <div className="container mx-auto px-4 md:px-8 max-w-4xl">
        
        <div className="text-center mb-12">
           <h1 className="text-5xl md:text-7xl font-heading font-black uppercase text-white drop-shadow-[4px_4px_0px_rgba(0,0,0,1)] mb-4">
             SECURE THE BAG
           </h1>
           <p className="font-bold text-xl bg-neo-yellow border-4 border-neo-black inline-block px-4 py-2 transform rotate-1 shadow-neo">
             Almost there. Give us the deets.
           </p>
        </div>

        <div className="bg-white border-4 border-neo-black shadow-[8px_8px_0px_rgba(0,0,0,1)] rounded-3xl p-8 md:p-12 mb-8">
           
           <h2 className="text-3xl font-heading font-black uppercase border-b-4 border-neo-black pb-4 mb-8">
             1. Where we dropping this?
           </h2>
           
           <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12 font-bold">
             <input type="text" placeholder="First Name" className="w-full bg-neo-bg border-4 border-neo-black px-4 py-3 focus:bg-neo-lime focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
             <input type="text" placeholder="Last Name" className="w-full bg-neo-bg border-4 border-neo-black px-4 py-3 focus:bg-neo-lime focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
             <input type="email" placeholder="Email" className="w-full bg-neo-bg border-4 border-neo-black px-4 py-3 focus:bg-neo-pink focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)] md:col-span-2" />
             <input type="text" placeholder="Address" className="w-full bg-neo-bg border-4 border-neo-black px-4 py-3 focus:bg-neo-blue focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)] md:col-span-2" />
             <input type="text" placeholder="City" className="w-full bg-neo-bg border-4 border-neo-black px-4 py-3 focus:bg-neo-orange focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
             <input type="text" placeholder="ZIP Code" className="w-full bg-neo-bg border-4 border-neo-black px-4 py-3 focus:bg-neo-yellow focus:outline-none shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
           </div>

           <h2 className="text-3xl font-heading font-black uppercase border-b-4 border-neo-black pb-4 mb-8">
             2. How you paying?
           </h2>
           
           <div className="flex flex-col space-y-4 mb-8">
             <button 
               onClick={() => setMethod('upi')}
               className={`flex items-center p-4 border-4 border-neo-black rounded-xl font-bold text-xl transition-all ${method==='upi'?'bg-neo-lime shadow-[inset_4px_4px_0px_rgba(0,0,0,1)]':'bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1'}`}
             >
               <Zap className="mr-4" /> UPI / QR Code
               {method==='upi' && <CheckCircle className="ml-auto" />}
             </button>
             <button 
               onClick={() => setMethod('card')}
               className={`flex items-center p-4 border-4 border-neo-black rounded-xl font-bold text-xl transition-all ${method==='card'?'bg-neo-blue text-white shadow-[inset_4px_4px_0px_rgba(0,0,0,1)]':'bg-white shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1'}`}
             >
               <CreditCard className="mr-4" /> Credit / Debit Card
               {method==='card' && <CheckCircle className="ml-auto" />}
             </button>
           </div>

           {/* Dummy Card Form */}
           {method === 'card' && (
             <motion.div initial={{opacity:0, height:0}} animate={{opacity:1, height:'auto'}} className="bg-neo-bg p-6 border-4 border-neo-black rounded-xl mb-12 font-bold space-y-4 shadow-[inset_2px_2px_4px_rgba(0,0,0,0.1)]">
               <input type="text" placeholder="Card Number 0000 0000 0000 0000" className="w-full bg-white border-4 border-neo-black px-4 py-3 focus:outline-none" />
               <div className="flex gap-4">
                 <input type="text" placeholder="MM/YY" className="w-1/2 bg-white border-4 border-neo-black px-4 py-3 focus:outline-none" />
                 <input type="text" placeholder="CVC" className="w-1/2 bg-white border-4 border-neo-black px-4 py-3 focus:outline-none" />
               </div>
             </motion.div>
           )}

           <button className="neo-btn w-full py-6 text-3xl uppercase tracking-wider bg-neo-yellow text-neo-black hover:bg-neo-black hover:text-neo-yellow group">
             PAY $110 NOW <span className="inline-block transition-transform group-hover:translate-x-2">🚀</span>
           </button>
           
           <p className="text-center font-bold text-gray-500 mt-6 text-sm">
             🔒 Fully encrypted. We don't steal your data, that's bad vibes.
           </p>

        </div>

        <Link to="/cart" className="font-bold border-b-4 border-neo-black hover:text-neo-pink hover:border-neo-pink transition-colors">
          Wait, go back to my bag
        </Link>
      </div>
    </div>
  );
};

export default Checkout;
