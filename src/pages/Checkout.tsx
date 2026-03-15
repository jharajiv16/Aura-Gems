import { useState } from 'react';

import { CreditCard, Wallet, Smartphone, ShieldCheck } from 'lucide-react';

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');

  return (
    <div className="bg-aura-black text-aura-light min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        <h1 className="text-4xl font-heading font-bold text-white mb-10 text-center md:text-left">Secure <span className="text-aura-gold">Checkout</span></h1>
        
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form Area */}
          <div className="lg:w-2/3 space-y-10">
            
            {/* Contact & Shipping */}
            <div className="bg-aura-dark p-8 border border-aura-gold/10">
              <h2 className="text-xl font-heading text-white mb-6 uppercase tracking-wider flex items-center">
                <span className="w-8 h-8 rounded-full bg-aura-gold/20 text-aura-gold flex items-center justify-center mr-4 text-sm font-bold">1</span>
                Shipping Details
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">First Name</label>
                  <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="First Name" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Last Name</label>
                  <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="Last Name" />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Address</label>
                  <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="Street Address" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">City</label>
                  <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="City" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">PIN Code</label>
                  <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="PIN Code" />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">State</label>
                  <select className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors appearance-none">
                    <option>Maharashtra</option>
                    <option>Delhi</option>
                    <option>Karnataka</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Phone Phone</label>
                  <input type="tel" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="+91" />
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-aura-dark p-8 border border-aura-gold/10">
              <h2 className="text-xl font-heading text-white mb-6 uppercase tracking-wider flex items-center">
                <span className="w-8 h-8 rounded-full bg-aura-gold/20 text-aura-gold flex items-center justify-center mr-4 text-sm font-bold">2</span>
                Payment Method
              </h2>
              
              <div className="flex space-x-4 mb-8 border-b border-aura-gold/10 pb-4">
                <button 
                  onClick={() => setPaymentMethod('upi')}
                  className={`flex items-center pb-4 px-2 -mb-[17px] border-b-2 transition-colors ${paymentMethod === 'upi' ? 'border-aura-gold text-aura-gold' : 'border-transparent text-gray-400 hover:text-white'}`}
                >
                  <Smartphone size={18} className="mr-2" /> UPI
                </button>
                <button 
                  onClick={() => setPaymentMethod('card')}
                  className={`flex items-center pb-4 px-2 -mb-[17px] border-b-2 transition-colors ${paymentMethod === 'card' ? 'border-aura-gold text-aura-gold' : 'border-transparent text-gray-400 hover:text-white'}`}
                >
                  <CreditCard size={18} className="mr-2" /> Card
                </button>
                <button 
                  onClick={() => setPaymentMethod('netbanking')}
                  className={`flex items-center pb-4 px-2 -mb-[17px] border-b-2 transition-colors ${paymentMethod === 'netbanking' ? 'border-aura-gold text-aura-gold' : 'border-transparent text-gray-400 hover:text-white'}`}
                >
                  <Wallet size={18} className="mr-2" /> Net Banking
                </button>
              </div>

              <div className="py-4">
                {paymentMethod === 'upi' && (
                  <div className="animate-fade-in">
                    <p className="text-sm text-gray-400 mb-4">Pay instantly using any UPI app (GPay, PhonePe, Paytm, etc.)</p>
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">UPI ID / VPA</label>
                    <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="username@upi" />
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div className="grid grid-cols-2 gap-6 animate-fade-in">
                    <div className="col-span-2">
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Card Number</label>
                      <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="0000 0000 0000 0000" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Expiry (MM/YY)</label>
                      <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="MM/YY" />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">CVV</label>
                      <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="123" />
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div className="animate-fade-in">
                    <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Select Bank</label>
                    <select className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors appearance-none">
                      <option>HDFC Bank</option>
                      <option>ICICI Bank</option>
                      <option>State Bank of India</option>
                      <option>Axis Bank</option>
                      <option>Other Banks</option>
                    </select>
                  </div>
                )}
              </div>
            </div>
            
          </div>

          {/* Order Summary */}
          <div className="lg:w-1/3">
            <div className="bg-aura-dark p-8 border border-aura-gold/10 sticky top-32">
              <h3 className="text-xl font-heading text-white mb-6 uppercase tracking-wider">In Your Cart</h3>
              
              <div className="space-y-4 mb-6 border-b border-aura-gold/10 pb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Amethyst Intuition (x1)</span>
                  <span className="text-white">₹2,499</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-400">Supreme Tiger Eye (x2)</span>
                  <span className="text-white">₹3,998</span>
                </div>
              </div>

              <div className="space-y-4 mb-6 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">₹6,497</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className="text-aura-gold">Free</span>
                </div>
                <div className="border-t border-aura-gold/10 pt-4 flex justify-between font-semibold text-lg">
                  <span className="text-white">Total</span>
                  <span className="text-white">₹6,497</span>
                </div>
              </div>

              <button className="btn-primary w-full flex justify-center items-center mb-6">
                Complete Order
              </button>

              <div className="flex items-start text-xs text-gray-500 bg-aura-black p-4 border border-aura-gold/5">
                <ShieldCheck size={28} className="text-aura-gold mr-3 shrink-0" />
                <p>All transactions are 256-bit encrypted and secure. Aura Gems respects your privacy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
