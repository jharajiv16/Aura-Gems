import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-aura-dark pt-16 pb-8 border-t border-aura-gold/20">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand & Description */}
          <div>
            <Link to="/" className="text-2xl font-heading font-bold text-aura-gold tracking-widest mb-6 inline-block">
              AURA GEMS
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Discover the profound energy and exquisite beauty of certified natural gemstones. Elevate your spiritual journey with luxury.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-aura-gold transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-aura-gold transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-aura-gold transition-colors">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading text-lg mb-6 uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/about" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">About Us</Link>
              </li>
              <li>
                <Link to="/shop" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">Shop Collection</Link>
              </li>
              <li>
                <Link to="/blog" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">Healing Blog</Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">Contact Us</Link>
              </li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h3 className="text-white font-heading text-lg mb-6 uppercase tracking-wider">Customer Care</h3>
            <ul className="space-y-3">
              <li>
                <Link to="#" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">Shipping & Returns</Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">Track Order</Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">FAQ</Link>
              </li>
              <li>
                <Link to="#" className="text-gray-400 hover:text-aura-gold text-sm transition-colors">Wrist Size Guide</Link>
              </li>
            </ul>
          </div>

          {/* Contact & Newsletter */}
          <div>
            <h3 className="text-white font-heading text-lg mb-6 uppercase tracking-wider">Stay Connected</h3>
            <div className="space-y-4 mb-6 text-sm text-gray-400">
              <p className="flex items-center">
                <Phone size={16} className="text-aura-gold mr-3" />
                +1 (555) 123-4567
              </p>
              <p className="flex items-center">
                <Mail size={16} className="text-aura-gold mr-3" />
                support@auragems.com
              </p>
              <p className="flex items-center">
                <MapPin size={16} className="text-aura-gold mr-3" />
                123 Crystal Avenue, NY
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-aura-gold/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>&copy; {new Date().getFullYear()} Aura Gems. All rights reserved.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="#" className="hover:text-aura-gold transition-colors">Privacy Policy</Link>
            <Link to="#" className="hover:text-aura-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
