import { Link } from "wouter";
import { Truck, Droplets, Tag, Phone, Clock, ShieldCheck, MapPin } from "lucide-react";
import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";
import tanker4 from "@assets/2025-12-12_1775054533357.webp";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-primary pt-20 pb-32 md:pt-32 md:pb-40 overflow-hidden">
        {/* Background decorative elements */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary rounded-full mix-blend-overlay filter blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
        </div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-white/10 text-white backdrop-blur-sm px-4 py-2 rounded-full mb-8 border border-white/20">
              <Clock size={16} className="text-accent" />
              <span className="text-sm font-semibold tracking-wider uppercase">Open 24/7 in Nashik</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-white mb-6 leading-tight font-serif">
              24x7 Water Tanker Service in <span className="text-accent">Nashik</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-100 mb-10 font-medium flex items-center justify-center gap-3">
              <span>Fast</span>
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              <span>Fresh</span>
              <span className="w-2 h-2 bg-secondary rounded-full"></span>
              <span>Affordable</span>
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="tel:9881883141"
                className="w-full sm:w-auto bg-accent hover:bg-accent/90 text-white text-lg font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-xl hover:shadow-accent/30"
              >
                <Phone size={24} className="animate-pulse" />
                Call Now: 098818 83141
              </a>
              <Link
                href="/services"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white text-lg font-bold px-8 py-4 rounded-xl flex items-center justify-center backdrop-blur-sm border border-white/20 transition-all"
              >
                Our Services
              </Link>
            </div>
          </div>
        </div>

        {/* Curved bottom edge */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none">
          <svg className="relative block w-[calc(100%+1.3px)] h-[50px] md:h-[80px]" data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,121.22,201.2,110.8A321.39,56.44Z" className="fill-background"></path>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-serif">Why Choose Shivsagar Jal Seva?</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">We pride ourselves on delivering the best quality water with unmatched reliability.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="w-16 h-16 bg-blue-50 text-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Truck size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Fast Delivery</h3>
              <p className="text-muted-foreground">Our fleet of TATA trucks is always ready. We ensure prompt delivery to any location in Nashik within hours of your call.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="w-16 h-16 bg-blue-50 text-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Droplets size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Fresh Water</h3>
              <p className="text-muted-foreground">We source from clean, verified water points ensuring you get crystal clear water suitable for all your daily needs.</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
              <div className="w-16 h-16 bg-blue-50 text-secondary rounded-2xl flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-colors">
                <Tag size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Affordable Rates</h3>
              <p className="text-muted-foreground">Honest pricing with no hidden charges. We offer the most competitive rates for water tanker delivery in the entire Nashik region.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4 font-serif">Our Dedicated Fleet</h2>
              <p className="text-muted-foreground max-w-2xl text-lg">Our orange TATA trucks are a symbol of reliability across Nashik. Always maintained, always ready.</p>
            </div>
            <a href="tel:9881883141" className="text-primary font-bold hover:text-accent flex items-center gap-2 group">
              Book a tanker today <Phone size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {[
              { src: tanker1, alt: "Shivsagar Jal Seva Tanker delivering water" },
              { src: tanker2, alt: "Orange TATA water tanker" },
              { src: tanker3, alt: "Shivsagar Jal Seva water tanker truck" },
              { src: tanker4, alt: "Water delivery service vehicle" },
            ].map((img, i) => (
              <div key={i} className="group relative aspect-[4/3] overflow-hidden rounded-2xl shadow-md">
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust/Testimonials Section */}
      <section className="py-16 md:py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary rounded-full mix-blend-overlay filter blur-3xl opacity-30 transform translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <ShieldCheck size={48} className="text-accent mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-8 font-serif">Trusted by Hundreds in Nashik</h2>
            
            <div className="bg-white/10 backdrop-blur-md border border-white/20 p-8 md:p-12 rounded-3xl mb-10 text-left relative">
              <div className="text-6xl text-accent absolute top-6 left-6 opacity-30 font-serif">"</div>
              <p className="text-xl md:text-2xl leading-relaxed italic text-blue-50 relative z-10 font-serif">
                Shivsagar Jal Seva saved us during a major water cut. Their orange truck arrived within 45 minutes of my call. The water was clean and the driver was very professional. Highly recommended!
              </p>
              <div className="mt-8 flex items-center gap-4">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center font-bold text-xl">R</div>
                <div>
                  <p className="font-bold text-lg">Rahul D.</p>
                  <p className="text-blue-200 text-sm">Residential Customer, Trimbak Road</p>
                </div>
              </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-white/20 pt-10">
              <div>
                <p className="text-4xl font-extrabold text-accent mb-2">24/7</p>
                <p className="text-blue-100 font-medium">Availability</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-accent mb-2">100%</p>
                <p className="text-blue-100 font-medium">Reliability</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-accent mb-2">Fast</p>
                <p className="text-blue-100 font-medium">Response Time</p>
              </div>
              <div>
                <p className="text-4xl font-extrabold text-accent mb-2"><MapPin size={32} className="inline" /></p>
                <p className="text-blue-100 font-medium">All Over Nashik</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
