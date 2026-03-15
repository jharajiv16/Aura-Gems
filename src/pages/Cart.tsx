import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, X, Lock } from 'lucide-react';

const MOCK_CART = [
  { id: 1, name: "Amethyst Intuition", size: "6.5\" (Medium)", price: 2499, quantity: 1, image: "/amethyst_bracelet.png" },
  { id: 2, name: "Supreme Tiger Eye", size: "7.0\" (Large)", price: 1999, quantity: 2, image: "/tigereye_bracelet.png" }
];

const Cart = () => {
  const [items, setItems] = useState(MOCK_CART);

  const updateQuantity = (id: number, delta: number) => {
    setItems(items.map(item => {
      if (item.id === id) {
        const newD = item.quantity + delta;
        return { ...item, quantity: Math.max(1, newD) };
      }
      return item;
    }));
  };

  const removeItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const subtotal = items.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const shipping = subtotal > 0 ? 0 : 0; // Free shipping
  const total = subtotal + shipping;

  return (
    <div className="bg-aura-black text-aura-light min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8">
        <h1 className="text-4xl font-heading font-bold text-white mb-10 text-center md:text-left">Your <span className="text-aura-gold">Cart</span></h1>
        
        {items.length === 0 ? (
          <div className="text-center py-20 bg-aura-dark border border-aura-gold/10">
            <h2 className="text-2xl text-white font-heading mb-4">Your cart is empty.</h2>
            <p className="text-gray-400 mb-8">Discover our collection of spiritual and healing gemstones.</p>
            <Link to="/shop" className="btn-primary inline-block">Explore Shop</Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-12">
            {/* Cart Items */}
            <div className="lg:w-2/3">
              <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-aura-gold/20 text-xs font-semibold uppercase tracking-widest text-gray-500">
                <div className="col-span-6">Product</div>
                <div className="col-span-3 text-center">Quantity</div>
                <div className="col-span-3 text-right">Total</div>
              </div>
              
              <div className="divide-y divide-aura-gold/10">
                {items.map(item => (
                  <div key={item.id} className="py-8 flex flex-col md:grid md:grid-cols-12 gap-4 items-center">
                    <div className="col-span-6 flex items-center w-full">
                      <div className="w-20 h-24 bg-aura-dark shrink-0 mr-6 border border-aura-gold/10">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div>
                        <Link to={`/product/${item.id}`} className="text-lg font-heading text-white hover:text-aura-gold transition-colors block mb-1">
                          {item.name}
                        </Link>
                        <p className="text-sm text-gray-500 mb-2">Size: {item.size}</p>
                        <button onClick={() => removeItem(item.id)} className="text-xs text-aura-gold hover:underline flex items-center">
                          <X size={14} className="mr-1" /> Remove
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-3 flex justify-center w-full md:w-auto mt-4 md:mt-0">
                      <div className="flex border border-aura-gold/20 h-10 w-28">
                        <button onClick={() => updateQuantity(item.id, -1)} className="w-8 flex items-center justify-center text-aura-gold hover:bg-aura-gold/10">
                          <Minus size={14} />
                        </button>
                        <div className="flex-grow flex items-center justify-center text-white text-sm">
                          {item.quantity}
                        </div>
                        <button onClick={() => updateQuantity(item.id, 1)} className="w-8 flex items-center justify-center text-aura-gold hover:bg-aura-gold/10">
                          <Plus size={14} />
                        </button>
                      </div>
                    </div>
                    
                    <div className="col-span-3 text-right w-full md:w-auto mt-4 md:mt-0 text-white font-semibold">
                      ₹{item.price * item.quantity}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:w-1/3">
              <div className="bg-aura-dark p-8 border border-aura-gold/10 sticky top-32">
                <h3 className="text-xl font-heading text-white mb-6 uppercase tracking-wider">Order Summary</h3>
                
                <div className="space-y-4 mb-6 text-sm">
                  <div className="flex justify-between text-gray-400">
                    <span>Subtotal</span>
                    <span className="text-white">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-400">
                    <span>Shipping</span>
                    <span className="text-aura-gold">Free</span>
                  </div>
                  <div className="border-t border-aura-gold/10 pt-4 flex justify-between font-semibold text-lg">
                    <span className="text-white">Total</span>
                    <span className="text-white">₹{total}</span>
                  </div>
                </div>

                <Link to="/checkout" className="btn-primary w-full flex justify-center items-center mb-4">
                  Proceed to Checkout
                </Link>

                <div className="flex items-center justify-center text-xs text-gray-500 mt-6">
                  <Lock size={14} className="mr-2 text-aura-gold" />
                  Secure Encrypted Checkout
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Cart;
