import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, User, Search, Menu, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Lore', path: '/about' },
    { name: 'Tea', path: '/blog' },
    { name: 'Hit Us Up', path: '/contact' },
  ];

  return (
    <>
      {/* Marquee Ticker */}
      <div className="bg-neo-lime border-b-4 border-neo-black text-neo-black py-2 overflow-hidden whitespace-nowrap flex z-50 fixed w-full top-0">
        <div className="animate-marquee flex font-bold font-sans tracking-wide text-sm">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="mx-4 flex items-center">
              <Sparkles size={14} className="mr-2" /> RESTOCK DROPPING FRIDAY 
              <Sparkles size={14} className="ml-2" /> FREE SHIPPING ON ORDERS $50+
            </span>
          ))}
        </div>
      </div>

      <nav
        className={`fixed w-full z-40 transition-all duration-300 top-10 ${
          isScrolled ? 'bg-white border-b-4 border-neo-black shadow-neo py-3' : 'bg-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link to="/" className="text-3xl font-heading font-black text-neo-pink tracking-tight shrink-0 drop-shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:scale-105 transition-transform">
              AURA GEMS ✦
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-2 items-center">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`font-heading font-semibold text-lg px-4 py-2 rounded-xl transition-all border-2 ${
                    location.pathname === link.path 
                    ? 'bg-neo-yellow border-neo-black shadow-[2px_2px_0px_rgba(0,0,0,1)]' 
                    : 'border-transparent text-neo-black hover:border-neo-black hover:bg-white hover:shadow-[2px_2px_0px_rgba(0,0,0,1)]'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* Icons */}
            <div className="hidden md:flex items-center space-x-6">
              <button aria-label="Search" className="text-neo-black hover:text-neo-pink transition-colors hover:scale-110">
                <Search size={24} strokeWidth={2.5} />
              </button>
              <button aria-label="Account" className="text-neo-black hover:text-neo-blue transition-colors hover:scale-110">
                <User size={24} strokeWidth={2.5} />
              </button>
              <Link to="/cart" aria-label="Cart" className="text-neo-black hover:text-neo-orange transition-colors relative hover:scale-110">
                <ShoppingCart size={24} strokeWidth={2.5} />
                <span className="absolute -top-3 -right-3 bg-neo-pink text-white border-2 border-neo-black font-bold rounded-full h-6 w-6 flex items-center justify-center text-xs">
                  0
                </span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center space-x-4">
              <Link to="/cart" aria-label="Cart" className="text-neo-black relative">
                <ShoppingCart size={28} strokeWidth={2.5} />
                 <span className="absolute -top-2 -right-2 bg-neo-pink text-white border-2 border-neo-black font-bold rounded-full h-5 w-5 flex items-center justify-center text-[10px]">
                  0
                </span>
              </Link>
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-neo-black focus:outline-none p-1 border-2 border-neo-black rounded-lg bg-neo-yellow shadow-[2px_2px_0px_rgba(0,0,0,1)]"
                aria-label="Toggle Menu"
              >
                {isMobileMenuOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-0 w-full bg-white border-b-4 border-neo-black shadow-neo z-40 flex flex-col p-6 space-y-4"
            >
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  className="text-2xl font-heading font-black text-neo-black py-3 border-b-2 border-neo-black border-dashed hover:text-neo-pink hover:pl-4 transition-all"
                >
                  {link.name}
                </Link>
              ))}
              <div className="pt-6 flex justify-around">
                <button aria-label="Search" className="bg-neo-blue text-white p-3 rounded-full border-2 border-neo-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                  <Search size={24} />
                </button>
                <button aria-label="Account" className="bg-neo-pink text-white p-3 rounded-full border-2 border-neo-black shadow-[2px_2px_0px_rgba(0,0,0,1)]">
                  <User size={24} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
};

export default Navbar;
