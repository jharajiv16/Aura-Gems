import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const Contact = () => {
  return (
    <div className="bg-aura-black text-aura-light min-h-screen pt-24 pb-32">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4 text-center">Contact <span className="text-aura-gold">Us</span></h1>
        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16">Have questions about your order or need help choosing the right gemstone? We're here to assist you.</p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Contact Info */}
          <div className="space-y-8 lg:pr-12">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-aura-dark border border-aura-gold/20 rounded-full flex items-center justify-center shrink-0 mr-6">
                <MessageCircle size={20} className="text-aura-gold" />
              </div>
              <div>
                <h3 className="text-xl font-heading text-white mb-2">WhatsApp Support</h3>
                <p className="text-gray-400 text-sm mb-3">Fastest response time for order queries and sizing help.</p>
                <a href="https://wa.me/15551234567" target="_blank" rel="noreferrer" className="text-aura-gold hover:underline flex items-center">
                  Chat Now (+1 555-123-4567)
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-aura-dark border border-aura-gold/20 rounded-full flex items-center justify-center shrink-0 mr-6">
                <Mail size={20} className="text-aura-gold" />
              </div>
              <div>
                <h3 className="text-xl font-heading text-white mb-2">Email Us</h3>
                <p className="text-gray-400 text-sm mb-3">For wholesale inquiries and custom orders.</p>
                <a href="mailto:support@auragems.com" className="text-aura-gold hover:underline">
                  support@auragems.com
                </a>
              </div>
            </div>

            <div className="flex items-start">
              <div className="w-12 h-12 bg-aura-dark border border-aura-gold/20 rounded-full flex items-center justify-center shrink-0 mr-6">
                <MapPin size={20} className="text-aura-gold" />
              </div>
              <div>
                <h3 className="text-xl font-heading text-white mb-2">Visit Our Studio</h3>
                <p className="text-gray-400 text-sm mb-1">123 Crystal Avenue, Suite 400</p>
                <p className="text-gray-400 text-sm">New York, NY 10001</p>
                <p className="text-xs text-aura-gold mt-2 uppercase tracking-widest border border-aura-gold/20 inline-block px-2 py-1">By Appointment Only</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="w-12 h-12 bg-aura-dark border border-aura-gold/20 rounded-full flex items-center justify-center shrink-0 mr-6">
                <Phone size={20} className="text-aura-gold" />
              </div>
              <div>
                <h3 className="text-xl font-heading text-white mb-2">Call Us</h3>
                <p className="text-gray-400 text-sm mb-1">+1 (555) 123-4567</p>
                <p className="text-xs text-gray-500 mt-1">Mon-Fri, 9am - 5pm EST</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-aura-dark p-8 border border-aura-gold/10">
            <h2 className="text-2xl font-heading text-white mb-6">Send a Message</h2>
            <form className="space-y-6" onSubmit={e => e.preventDefault()}>
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Name</label>
                <input type="text" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="Your Name" />
              </div>
              
              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Email Address</label>
                <input type="email" className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors" placeholder="your@email.com" />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Inquiry Type</label>
                <select className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors appearance-none">
                  <option>General Question</option>
                  <option>Order Status</option>
                  <option>Custom Bracelet Request</option>
                  <option>Returns & Exchanges</option>
                </select>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-gray-500 mb-2">Message</label>
                <textarea rows={5} className="w-full bg-aura-black border border-aura-gold/20 text-white px-4 py-3 focus:outline-none focus:border-aura-gold transition-colors resize-none" placeholder="How can we help you?..."></textarea>
              </div>

              <button className="btn-primary w-full">Send Message</button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
