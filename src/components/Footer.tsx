import { Facebook, Twitter, Instagram, Phone, Mail, Globe, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

export const Footer = () => {
  return (
    <footer className="relative bg-[#2563eb] text-white overflow-hidden">
      {/* World Map Dots Pattern overlay - Using a repeating radial gradient to simulate dots */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.4) 1px, transparent 1px)`,
          backgroundSize: '24px 24px'
        }}
      />
      
      {/* Optional: Add a very faint SVG world map if available, but dots are cleaner for watermark */}
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 lg:py-28">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 lg:gap-24">
          {/* Column 1: About Company */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight text-white">About Company</h3>
            <p className="text-white/70 leading-relaxed font-light text-lg">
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
                  className="w-11 h-11 rounded-full border border-white/30 flex items-center justify-center transition-all hover:bg-white hover:text-[#2563eb] hover:scale-110 active:scale-95 bg-transparent"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: Customer Support */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight text-white">Customer Support</h3>
            <p className="text-white/70 leading-relaxed font-light text-lg">
              Our dedicated support team is available around the clock to ensure your travels are smooth and worry-free.
            </p>
            <div className="space-y-6">
              <div className="flex items-center gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center transition-all group-hover:bg-white/20 group-hover:scale-105">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-widest font-bold mb-0.5">Phone Number</p>
                  <p className="text-xl font-medium">+254-890-0055</p>
                </div>
              </div>
              <div className="flex items-center gap-5 group cursor-pointer">
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center transition-all group-hover:bg-white/20 group-hover:scale-105">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-white/60 text-xs uppercase tracking-widest font-bold mb-0.5">Email Address</p>
                  <p className="text-xl font-medium">xyz@yourdomain.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Column 3: Get Updates & More */}
          <div className="space-y-8">
            <h3 className="text-3xl font-serif font-bold tracking-tight text-white">Get Updates & More</h3>
            <p className="text-white/70 leading-relaxed font-light text-lg">
              Join our community and get a <span className="text-white font-bold underline decoration-white/30 underline-offset-4">15% discount</span> on your next adventure when you sign up today.
            </p>
            <div className="space-y-4">
              <input 
                type="email" 
                placeholder="Your email address.." 
                className="w-full px-7 py-5 rounded-full bg-white text-gray-900 focus:outline-none focus:ring-4 focus:ring-white/20 placeholder:text-gray-400 transition-all text-lg"
              />
              <Button className="w-full bg-transparent border border-white/60 hover:bg-white hover:text-[#2563eb] rounded-full py-8 text-base font-black tracking-widest transition-all uppercase shadow-lg hover:shadow-white/10">
                SIGN UP NOW
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#1e40af] relative z-10 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col lg:flex-row justify-between items-center gap-8 text-center lg:text-left">
          <p className="text-white/60 text-base tracking-wide">
            Copyright © 2024 <span className="font-bold text-white uppercase tracking-tighter">Travein</span>. All right reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4 text-white/60 text-sm font-semibold uppercase tracking-widest">
            {['Privacy Policy', 'About us', 'Support', 'Faq', 'Terms & Conditions'].map((link) => (
              <a key={link} href="#" className="hover:text-white transition-colors relative group">
                {link}
                <span className="absolute -bottom-1.5 left-0 w-0 h-0.5 bg-white transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};