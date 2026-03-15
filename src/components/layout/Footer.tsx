import { Link } from 'react-router-dom';
import { Instagram, Smile, MessageCircle, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-neo-blue border-t-8 border-neo-black pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          
          {/* Brand & Description */}
          <div className="neo-box p-6 bg-neo-pink">
            <Link to="/" className="text-3xl font-heading font-black text-white tracking-widest mb-4 inline-block drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
              AURA GEMS
            </Link>
            <p className="text-neo-black font-semibold text-sm leading-relaxed mb-6">
              Not your grandma's crystals. Bold energy, vibrant colors, strictly no bad vibes allowed.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-white border-2 border-neo-black rounded-full flex items-center justify-center shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
                <Instagram size={20} strokeWidth={2.5} />
              </a>
              <a href="#" className="w-10 h-10 bg-neo-yellow border-2 border-neo-black rounded-full flex items-center justify-center shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
                <MessageCircle size={20} strokeWidth={2.5} />
              </a>
              <a href="#" className="w-10 h-10 bg-neo-lime border-2 border-neo-black rounded-full flex items-center justify-center shadow-[2px_2px_0px_rgba(0,0,0,1)] hover:-translate-y-1 transition-transform">
                <Smile size={20} strokeWidth={2.5} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="neo-box p-6 bg-white">
            <h3 className="text-neo-black font-heading font-bold text-xl mb-6 border-b-4 border-neo-black pb-2 inline-block">The Plugs</h3>
            <ul className="space-y-4 font-bold text-sm">
              <li>
                <Link to="/about" className="hover:text-neo-pink hover:pl-2 transition-all flex items-center">✦ Lore</Link>
              </li>
              <li>
                <Link to="/shop" className="hover:text-neo-blue hover:pl-2 transition-all flex items-center">✦ Shop Drops</Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-neo-orange hover:pl-2 transition-all flex items-center">✦ The Tea</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-neo-lime hover:pl-2 transition-all flex items-center">✦ Hit Us Up</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div className="neo-box p-6 bg-white">
            <h3 className="text-neo-black font-heading font-bold text-xl mb-6 border-b-4 border-neo-black pb-2 inline-block">Help & FAQ</h3>
            <ul className="space-y-4 font-bold text-sm">
              <li>
                <Link to="#" className="text-neo-black hover:text-neo-pink hover:underline transition-all">Shipping & Returns</Link>
              </li>
              <li>
                <Link to="#" className="text-neo-black hover:text-neo-blue hover:underline transition-all">Track My Box</Link>
              </li>
              <li>
                <Link to="#" className="text-neo-black hover:text-neo-orange hover:underline transition-all">Size Guide</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div className="neo-box p-6 bg-neo-yellow">
            <h3 className="text-neo-black font-heading font-bold text-xl mb-4">Vibe Check Inbox</h3>
            <p className="font-semibold text-sm mb-4">Sign up for drops and exclusive magic.</p>
            <div className="flex flex-col space-y-3">
              <input type="email" placeholder="YOUR@EMAIL!!" className="w-full bg-white border-4 border-neo-black px-4 py-3 font-bold focus:outline-none shadow-[4px_4px_0px_rgba(0,0,0,1)]" />
              <button className="bg-neo-orange border-4 border-neo-black text-white font-black py-3 px-4 shadow-[4px_4px_0px_rgba(0,0,0,1)] hover:-translate-y-1 hover:shadow-[6px_6px_0px_rgba(0,0,0,1)] active:translate-y-1 active:shadow-none transition-all uppercase tracking-wider">
                Subscribe
              </button>
            </div>
            
            <div className="mt-6 flex items-center font-bold text-sm">
              <MapPin size={20} strokeWidth={2.5} className="mr-2" />
              123 Crystal Core, NY
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t-4 border-neo-black pt-8 flex flex-col md:flex-row justify-between items-center font-bold text-sm">
          <p className="bg-white border-2 border-neo-black px-4 py-2 shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            &copy; {new Date().getFullYear()} AURA GEMS INC.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="#" className="bg-neo-black text-white px-4 py-2 hover:bg-neo-pink transition-colors">Privacy</Link>
            <Link to="#" className="bg-neo-black text-white px-4 py-2 hover:bg-neo-blue transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
