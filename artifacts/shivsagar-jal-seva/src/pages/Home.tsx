import { Link } from "wouter";
import { Star, Award, Users, Clock, CheckCircle, Truck, Droplets, Shield, Zap, Phone, Quote } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";
import tanker4 from "@assets/2025-12-12_1775054533357.webp";
import SEOMeta from "@/components/SEOMeta";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <SEOMeta />
      {/* SECTION 1: HERO */}
      <section className="relative w-full min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <img
            src={tanker1}
            alt="Shivsagar Jal Seva Water Tanker"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/70 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-transparent"></div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-3 font-serif tracking-tight drop-shadow-xl animate-in slide-in-from-bottom-8 duration-700">
            नाशिकचा विश्वासू पाणी पुरवठादार
          </h1>
          <p className="text-xl md:text-3xl text-white/90 font-medium mb-10 tracking-wide font-sans animate-in slide-in-from-bottom-10 duration-700 delay-150">
            Nashik's Most Trusted Water Tanker Supplier
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto animate-in slide-in-from-bottom-12 duration-700 delay-300">
            <a
              href="tel:9881883141"
              data-testid="button-hero-call"
              className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white text-lg font-bold px-10 py-5 rounded-full flex items-center justify-center gap-3 transition-all hover:scale-105 shadow-[0_0_40px_rgba(249,115,22,0.4)]"
            >
              <Phone size={24} className="animate-pulse" />
              Call Now
            </a>
            <Link
              href="/contact"
              data-testid="button-hero-directions"
              className="w-full sm:w-auto bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary text-lg font-bold px-10 py-5 rounded-full flex items-center justify-center transition-all backdrop-blur-sm"
            >
              Get Directions
            </Link>
            <a
              href="https://wa.me/919881883141"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-cta-whatsapp"
              className="w-full sm:w-auto bg-green-500 hover:bg-green-600 text-white text-lg font-bold px-10 py-5 rounded-full flex items-center justify-center gap-3 transition-all hover:scale-105"
            >
              <SiWhatsapp size={24} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
      {/* Rest of the content would continue here */}
    </div>
  );
}
