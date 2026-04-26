import { Facebook, Twitter, Instagram, Phone, Mail, Globe, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export const Footer = () => {
  return (
    <footer className="relative bg-[#2563eb] text-white overflow-hidden">
      {/* World Map Dots Pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #fff 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-24">
          {/* Column 1: About Company */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight">About Company</h3>
            <p className="text-white/70 leading-relaxed font-light">
              Travein is your ultimate travel companion, dedicated to crafting unforgettable journeys and seamless experiences. We believe every trip is a story waiting to be told.
            </p>
            <div className="flex gap-4">
              {[
                { Icon: Facebook, label: "Facebook" },
                { Icon: Twitter, label: "Twitter" },
                { Icon: Instagram, label: "Instagram" },
                { Icon: MessageCircle, label: "WhatsApp" },
                { Icon: Globe, label: "Behance" }
              ].map(({ Icon, label }, i) => (
                <a 
                  key={i} 
                  href="#" 
                  aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center transition-all hover:bg-white hover:text-[#2563eb] hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Customer Support */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight">Customer Support</h3>
            <p className="text-white/70 leading-relaxed font-light">
              Our dedicated support team is available around the clock to ensure your travels are smooth and worry-free.
            </p>
            <div className="space-y-5">
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-colors group-hover:bg-white/20">
                  <Phone size={18} />
                </div>
                <span className="text-lg font-medium">+254-890-0055</span>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center transition-colors group-hover:bg-white/20">
                  <Mail size={18} />
                </div>
                <span className="text-lg font-medium">xyz@yourdomain.com</span>
              </div>
            </div>
          </div>

          {/* Column 3: Get Updates & More */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight">Get Updates & More</h3>
            <p className="text-white/70 leading-relaxed font-light">
              Join our community and get a <span className="text-white font-bold">15% discount</span> on your next adventure when you sign up today.
            </p>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="Your email address.." 
                className="w-full px-6 py-4 rounded-full bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-white/50 placeholder:text-gray-400"
              />
              <Button className="w-full bg-transparent border border-white/40 hover:bg-white hover:text-[#2563eb] rounded-full py-7 text-sm font-bold tracking-widest transition-all">
                SIGN UP NOW
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-blue-900/40 relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col lg:flex-row justify-between items-center gap-6 text-center lg:text-left">
          <p className="text-white/60 text-sm tracking-wide">
            Copyright © 2024 <span className="font-bold text-white">Travein</span>. All right reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-white/60 text-sm font-medium">
            {['Privacy Policy', 'About us', 'Support', 'Faq', 'Terms & Conditions'].map((link) => (
              <a key={link} href="#" className="hover:text-white transition-colors relative group">
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-white transition-all group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};