import { Link } from "wouter";
import { Star, Award, Users, Clock, CheckCircle, Truck, Droplets, Shield, Zap, Phone, Quote } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";
import tanker4 from "@assets/2025-12-12_1775054533357.webp";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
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
          </div>
        </div>
      </section>

      {/* SECTION 2: TRUST STATS BAR */}
      <section className="bg-primary/95 border-y border-white/10 backdrop-blur-xl relative z-20 -mt-2">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4 divide-x-0 md:divide-x divide-white/10">
            <div className="flex flex-col items-center text-center px-4">
              <Star className="text-secondary mb-2" size={32} />
              <span className="text-2xl font-bold text-white mb-1">5.0</span>
              <span className="text-sm text-secondary font-medium uppercase tracking-wider">Google Rating</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <Award className="text-secondary mb-2" size={32} />
              <span className="text-2xl font-bold text-white mb-1">10+ Years</span>
              <span className="text-sm text-secondary font-medium uppercase tracking-wider">Trusted</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <Users className="text-secondary mb-2" size={32} />
              <span className="text-2xl font-bold text-white mb-1">5000+</span>
              <span className="text-sm text-secondary font-medium uppercase tracking-wider">Customers</span>
            </div>
            <div className="flex flex-col items-center text-center px-4">
              <Clock className="text-secondary mb-2" size={32} />
              <span className="text-2xl font-bold text-white mb-1">24/7</span>
              <span className="text-sm text-secondary font-medium uppercase tracking-wider">Service</span>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ABOUT */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-secondary rounded-3xl rotate-3 scale-105 opacity-20 transition-transform group-hover:rotate-6 group-hover:scale-110 duration-500"></div>
              <img
                src={tanker3}
                alt="Our Water Tanker Fleet"
                className="relative z-10 w-full aspect-[4/3] object-cover rounded-3xl shadow-2xl"
              />
            </div>
            
            <div className="flex flex-col">
              <div className="inline-block bg-secondary/10 text-secondary px-4 py-2 rounded-full font-bold text-sm tracking-widest uppercase mb-6 w-max">
                About Us / आमच्याबद्दल
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-primary font-serif mb-2 leading-tight">
                नाशिकचे प्रमुख जलवितरण
              </h2>
              <p className="text-xl font-semibold text-muted-foreground mb-6">Nashik's Premier Water Delivery Network</p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Shivsagar Jal Seva has been the backbone of Nashik's water supply for over a decade. We specialize in fast, reliable, and affordable water tanker delivery for homes, construction sites, and commercial businesses.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Guaranteed pure and clean water",
                  "Large fleet of TATA tankers ready 24/7",
                  "Affordable rates with no hidden charges",
                  "Prompt delivery to any location in Nashik"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-lg font-medium text-foreground">
                    <div className="bg-accent/10 text-accent p-1 rounded-full flex-shrink-0">
                      <CheckCircle size={20} />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
              
              <Link
                href="/about"
                className="w-max bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-xl transition-all hover:shadow-lg"
              >
                Learn More About Us
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: SERVICES CARDS */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-primary font-serif mb-2">आमच्या सेवा</h2>
            <p className="text-xl font-semibold text-muted-foreground mb-4">Our Services</p>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Tailored water delivery solutions for every need. From daily household requirements to massive industrial projects.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                titleMr: "घरगुती पाणी पुरवठा",
                title: "Residential Water Supply",
                desc: "Quick fills for apartments, housing societies, and individual bungalows during shortages.",
                img: tanker2
              },
              {
                titleMr: "औद्योगिक पाणी पुरवठा",
                title: "Industrial Water Supply",
                desc: "High-capacity water delivery for factories, manufacturing units, and production plants.",
                img: tanker4
              },
              {
                titleMr: "व्यावसायिक पाणी पुरवठा",
                title: "Commercial Water Supply",
                desc: "Reliable daily delivery for hotels, hospitals, schools, and large construction sites.",
                img: tanker1
              }
            ].map((service, i) => (
              <div key={i} className="group relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl cursor-pointer">
                <img
                  src={service.img}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent opacity-90 transition-opacity group-hover:opacity-100"></div>
                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                  <p className="text-accent font-bold text-sm mb-1 transform transition-transform group-hover:-translate-y-2">{service.titleMr}</p>
                  <h3 className="text-2xl font-bold text-white mb-3 font-serif drop-shadow-md transform transition-transform group-hover:-translate-y-2">{service.title}</h3>
                  <p className="text-white/80 text-lg transform transition-all opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 duration-300 delay-100">
                    {service.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: WHY CHOOSE US */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/20 rounded-full mix-blend-overlay filter blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-white font-serif mb-2">आम्हाला का निवडा</h2>
            <p className="text-xl font-semibold text-white/70 mb-4">Why Choose Us</p>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              We don't just deliver water; we deliver peace of mind.
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6 max-w-5xl mx-auto">
            {[
              { titleMr: "जलद वितरण", title: "Fast Delivery", icon: Truck, desc: "Our massive fleet ensures dispatch within minutes of your call." },
              { titleMr: "स्वच्छ पाणी", title: "Clean Water", icon: Droplets, desc: "Sourced from verified points, perfectly safe for all uses." },
              { titleMr: "विश्वासू सेवा", title: "Reliable Service", icon: Shield, desc: "A decade of trust. When we commit a time, we stick to it." },
              { titleMr: "आणीबाणी सहाय्य", title: "Emergency Support", icon: Zap, desc: "24/7 availability for those unexpected late-night water cuts." }
            ].map((feature, i) => (
              <div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors group">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="text-white" size={32} />
                </div>
                <p className="text-accent font-bold text-sm mb-1">{feature.titleMr}</p>
                <h3 className="text-2xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="text-white/70 text-lg leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: GALLERY */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-primary font-serif mb-2">आमचा ताफा</h2>
            <p className="text-xl font-semibold text-muted-foreground mb-3">Our Fleet</p>
            <p className="text-lg text-muted-foreground">The orange trucks Nashik trusts.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {[tanker1, tanker2, tanker3, tanker4].map((img, i) => (
              <div key={i} className="relative aspect-square rounded-2xl overflow-hidden group shadow-md cursor-pointer">
                <img
                  src={img}
                  alt={`Tanker fleet ${i+1}`}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors z-10"></div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 shadow-[inset_0_0_50px_rgba(249,115,22,0.3)] transition-opacity duration-500 z-20 pointer-events-none"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: TESTIMONIALS */}
      <section className="py-24 bg-muted border-y border-gray-200">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-primary font-serif mb-2">ग्राहकांचे अभिप्राय</h2>
            <p className="text-xl font-semibold text-muted-foreground">What Our Customers Say</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                text: "Very fast service! Called at night and the tanker arrived within an hour.",
                name: "Prakash S.",
                loc: "Nashik"
              },
              {
                text: "Clean water and good communication throughout. Very professional.",
                name: "Meena K.",
                loc: "Trimbak Road"
              },
              {
                text: "Highly recommended for construction sites. Reliable and affordable.",
                name: "Suresh B.",
                loc: "Nashik"
              }
            ].map((review, i) => (
              <div key={i} className="bg-white rounded-3xl p-8 shadow-lg border border-gray-100 relative">
                <Quote className="absolute top-6 right-6 text-secondary/20" size={64} />
                <div className="flex gap-1 text-accent mb-6 relative z-10">
                  {[...Array(5)].map((_, j) => <Star key={j} size={20} fill="currentColor" />)}
                </div>
                <p className="text-lg text-foreground font-medium mb-8 relative z-10 leading-relaxed italic">
                  "{review.text}"
                </p>
                <div className="border-t border-gray-100 pt-6 mt-auto">
                  <p className="font-bold text-primary">{review.name}</p>
                  <p className="text-sm text-muted-foreground">{review.loc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: CTA SECTION */}
      <section className="py-24 bg-gradient-to-br from-accent to-[#d9620b] relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
        <div className="container mx-auto px-4 md:px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-6xl font-black text-white font-serif mb-3 drop-shadow-lg">
            पाण्याची गरज आहे? आत्ताच कॉल करा!
          </h2>
          <p className="text-2xl text-white/80 font-semibold mb-4">Need Water? Call Us Now!</p>
          <p className="text-xl md:text-2xl text-white/90 font-bold mb-12 tracking-wide drop-shadow-md">
            Available 24/7 · Fast Delivery · Clean Water
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="tel:9881883141"
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white text-xl font-bold px-10 py-5 rounded-full flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-xl"
              data-testid="button-cta-call"
            >
              <Phone size={24} />
              Call Now: 098818 83141
            </a>
            <a
              href="https://wa.me/919881883141"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white text-xl font-bold px-10 py-5 rounded-full flex items-center justify-center gap-3 transition-transform hover:scale-105 shadow-xl"
              data-testid="button-cta-whatsapp"
            >
              <SiWhatsapp size={24} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
