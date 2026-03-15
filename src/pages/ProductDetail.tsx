import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Truck, ShieldCheck, Heart, ArrowLeft, Plus, Minus } from 'lucide-react';

const PRODUCT_MOCK = {
  id: 1,
  name: "Amethyst Intuition",
  price: 2499,
  images: ["/amethyst_bracelet.png", "/amethyst_bracelet.png"],
  category: "Healing",
  description: "A profound healing tool, this Amethyst bracelet is crafted to soothe the mind, deepen meditation, and enhance intuitive abilities. Certified natural 8mm beads.",
  benefits: [
    "Promotes deep sleep and relaxation.",
    "Enhances spiritual awareness and intuition.",
    "Clears negative energy patterns."
  ],
  reviews: 124,
  rating: 4.8
};

const SIZES = ["6.0\" (Small)", "6.5\" (Medium)", "7.0\" (Large)", "7.5\" (X-Large)", "8.0\" (Custom)"];

const ProductDetail = () => {
  // id parameter not used for mock data
  const [activeImage, setActiveImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState(SIZES[1]);
  const [quantity, setQuantity] = useState(1);

  // Use the mock product for all IDs for demonstration
  const product = PRODUCT_MOCK;

  return (
    <div className="bg-aura-black text-aura-light min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8">
        {/* Breadcrumb */}
        <div className="mb-8 flex items-center text-sm text-gray-500">
          <Link to="/shop" className="hover:text-aura-gold transition-colors flex items-center">
            <ArrowLeft size={16} className="mr-2" /> Back to Shop
          </Link>
          <span className="mx-4">/</span>
          <span>{product.category}</span>
          <span className="mx-4">/</span>
          <span className="text-aura-light">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Product Gallery */}
          <div className="lg:w-1/2 flex flex-col-reverse md:flex-row gap-4">
            <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-24 md:w-24 md:h-32 shrink-0 border transition-colors ${
                    activeImage === idx ? 'border-aura-gold' : 'border-aura-gold/20 opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <motion.div 
              layoutId={`product-image-${product.id}`}
              className="flex-grow aspect-square md:aspect-[4/5] bg-aura-dark border border-aura-gold/10 relative"
            >
              <img 
                src={product.images[activeImage]} 
                alt={product.name} 
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 flex flex-col justify-center">
            <div className="mb-2 text-aura-gold text-xs uppercase tracking-[0.2em] font-bold">
              {product.category} Collection
            </div>
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">
              {product.name}
            </h1>
            
            <div className="flex items-center space-x-4 mb-6">
              <span className="text-2xl text-white tracking-widest">₹{product.price}</span>
              <div className="w-[1px] h-6 bg-gray-700" />
              <div className="flex items-center text-aura-gold text-sm">
                <Star size={16} fill="currentColor" className="mr-1" />
                <Star size={16} fill="currentColor" className="mr-1" />
                <Star size={16} fill="currentColor" className="mr-1" />
                <Star size={16} fill="currentColor" className="mr-1" />
                <Star size={16} fill="currentColor" className="mr-2" />
                <span className="text-gray-400">({product.reviews} reviews)</span>
              </div>
            </div>

            <p className="text-gray-400 leading-relaxed mb-8">
              {product.description}
            </p>

            <div className="mb-8 p-6 border border-aura-gold/10 bg-aura-dark">
              <h3 className="font-heading text-white mb-4 tracking-wider uppercase">Spiritual Benefits</h3>
              <ul className="space-y-3">
                {product.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start text-sm text-gray-400">
                    <span className="text-aura-gold mr-3 mt-1">✦</span>
                    {benefit}
                  </li>
                ))}
              </ul>
            </div>

            {/* Size Selector */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-semibold uppercase tracking-wider text-white">Wrist Size</span>
                <button className="text-xs text-aura-gold hover:underline">Size Guide</button>
              </div>
              <div className="flex flex-wrap gap-3">
                {SIZES.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-4 py-2 text-sm transition-colors border ${
                      selectedSize === size 
                      ? 'border-aura-gold text-aura-gold bg-aura-gold/10' 
                      : 'border-aura-gold/20 text-gray-400 hover:border-aura-gold/50'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity and Action */}
            <div className="flex flex-col sm:flex-row gap-4 mb-10">
              <div className="flex border border-aura-gold/20 shrink-0 h-14 w-32">
                <button 
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 flex items-center justify-center text-aura-gold hover:bg-aura-gold/10 transition-colors"
                >
                  <Minus size={16} />
                </button>
                <div className="flex-grow flex items-center justify-center text-white font-semibold">
                  {quantity}
                </div>
                <button 
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 flex items-center justify-center text-aura-gold hover:bg-aura-gold/10 transition-colors"
                >
                  <Plus size={16} />
                </button>
              </div>
              
              <button className="flex-grow btn-primary h-14 flex items-center justify-center">
                Add to Cart — ₹{product.price * quantity}
              </button>
              
              <button className="h-14 w-14 shrink-0 flex items-center justify-center border border-aura-gold/20 text-aura-gold hover:bg-aura-gold/10 transition-colors">
                <Heart size={20} />
              </button>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-2 gap-4 pt-8 border-t border-aura-gold/10">
              <div className="flex items-center text-sm text-gray-400">
                <ShieldCheck size={20} className="text-aura-gold mr-3 shrink-0" />
                <span>Lifetime Authenticity Guarantee</span>
              </div>
              <div className="flex items-center text-sm text-gray-400">
                <Truck size={20} className="text-aura-gold mr-3 shrink-0" />
                <span>Free Insured Global Shipping</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
