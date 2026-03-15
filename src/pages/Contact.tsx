import { Mail, MessageSquare, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="min-h-screen bg-neo-bg pt-28 pb-32 border-x-8 border-neo-black max-w-screen-2xl mx-auto">
      <div className="container mx-auto px-4 md:px-8 max-w-6xl">
        
        <div className="text-center mb-16">
           <h1 className="text-6xl md:text-8xl font-heading font-black uppercase text-white drop-shadow-[5px_5px_0px_rgba(0,0,0,1)] tracking-tight">
             HIT US UP
           </h1>
           <p className="mt-6 text-2xl font-bold bg-white inline-block px-6 py-2 border-4 border-neo-black shadow-[4px_4px_0px_rgba(0,0,0,1)] transform -rotate-1">
             We actually reply. Wild, right?
           </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          
          {/* Form */}
          <div className="lg:w-2/3 neo-box bg-neo-lime p-8 md:p-12 border-4">
            <h2 className="text-3xl font-heading font-black uppercase mb-8 drop-shadow-[2px_2px_0px_rgba(255,255,255,1)] text-neo-black border-b-4 border-neo-black pb-4 inline-block">Drop a message</h2>
            
            <form className="space-y-6 font-bold text-lg" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block mb-2 uppercase">Who dis?</label>
                  <input type="text" placeholder="Name" className="w-full bg-white border-4 border-neo-black px-4 py-3 focus:bg-neo-yellow focus:outline-none shadow-[4px_4px_0px_rgba(0,0,0,1)]" />
                </div>
                <div>
                  <label className="block mb-2 uppercase">Where to reply?</label>
                  <input type="email" placeholder="Email" className="w-full bg-white border-4 border-neo-black px-4 py-3 focus:bg-neo-pink focus:outline-none shadow-[4px_4px_0px_rgba(0,0,0,1)]" />
                </div>
              </div>
              
              <div>
                <label className="block mb-2 uppercase">What's the tea?</label>
                <textarea rows={5} placeholder="Tell us everything..." className="w-full bg-white border-4 border-neo-black px-4 py-3 focus:bg-neo-blue focus:outline-none shadow-[4px_4px_0px_rgba(0,0,0,1)] resize-none"></textarea>
              </div>
              
              <button className="neo-btn w-full text-2xl uppercase tracking-widest mt-4 bg-neo-black text-white hover:bg-neo-yellow shadow-[6px_6px_0px_rgba(255,255,255,1)]">
                SEND IT 🚀
              </button>
            </form>
          </div>

          {/* Info Cards */}
          <div className="lg:w-1/3 flex flex-col gap-6">
            <div className="neo-box bg-neo-pink p-8 border-4 text-center transform rotate-2 hover:rotate-0 transition-transform">
              <MessageSquare size={48} className="mx-auto mb-4 text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
              <h3 className="text-2xl font-heading font-black uppercase mb-2">WhatsApp</h3>
              <p className="font-bold bg-white border-2 border-neo-black rounded-lg py-1">+1 (555) 123-VIBE</p>
            </div>
            
            <div className="neo-box bg-neo-blue p-8 border-4 text-center transform -rotate-1 hover:rotate-0 transition-transform">
              <Mail size={48} className="mx-auto mb-4 text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
              <h3 className="text-2xl font-heading font-black uppercase mb-2">Email</h3>
              <p className="font-bold bg-white border-2 border-neo-black rounded-lg py-1">help@auragems.vibes</p>
            </div>
            
            <div className="neo-box bg-neo-orange p-8 border-4 text-center transform rotate-1 hover:rotate-0 transition-transform">
              <MapPin size={48} className="mx-auto mb-4 text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]" />
              <h3 className="text-2xl font-heading font-black uppercase mb-2">HQ</h3>
              <p className="font-bold bg-white border-2 border-neo-black rounded-lg py-1">123 Crystal Core, NY</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;
