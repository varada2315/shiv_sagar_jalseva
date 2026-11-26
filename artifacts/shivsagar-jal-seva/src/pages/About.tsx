import { Shield, Clock, MapPin, CheckCircle2, Droplets, Award } from "lucide-react";
import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="bg-primary pt-32 pb-24 text-center px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="inline-block bg-secondary/20 text-secondary px-4 py-2 rounded-full font-bold text-sm tracking-widest uppercase mb-6 border border-secondary/30">
            आमची कहाणी / Our Story
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-3 font-serif drop-shadow-lg">
            शिवसागर जलसेवा बद्दल
          </h1>
          <p className="text-2xl md:text-3xl text-white/70 font-semibold mb-6">About Shivsagar Jal Seva</p>
          <p className="text-xl md:text-2xl text-white/80 font-medium leading-relaxed">
            Nashik's most trusted water tanker supplier, delivering life's most essential resource whenever and wherever you need it.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 md:px-6">
        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="order-2 lg:order-1">
            <h2 className="text-4xl font-black text-primary mb-2 font-serif">विश्वासाचा वारसा</h2>
            <p className="text-xl font-semibold text-muted-foreground mb-6">A Legacy of Reliability</p>
            <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
              <p>
                Located on Trimbak Road, Shivsagar Jal Seva has built a strong reputation as Nashik's premier water delivery service. When regular water supplies face interruptions or when new construction demands large volumes of water, our orange TATA trucks are a welcome sight.
              </p>
              <p>
                We understand that water is an urgent necessity, which is why we operate <strong className="text-primary font-bold">24 hours a day, 7 days a week</strong>. Day or night, holiday or weekend, if you need water, Shivsagar Jal Seva will deliver.
              </p>
            </div>
            
            <div className="mt-10 space-y-5 bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-accent mt-1 flex-shrink-0" size={24} />
                <p className="font-bold text-primary text-lg">Clean, verified water sources for safety</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-accent mt-1 flex-shrink-0" size={24} />
                <p className="font-bold text-primary text-lg">Well-maintained fleet preventing contamination</p>
              </div>
              <div className="flex items-start gap-4">
                <CheckCircle2 className="text-accent mt-1 flex-shrink-0" size={24} />
                <p className="font-bold text-primary text-lg">Courteous staff and professional drivers</p>
              </div>
            </div>
          </div>
          
          <div className="order-1 lg:order-2 relative">
            <div className="absolute inset-0 bg-secondary rounded-[2.5rem] transform translate-x-6 translate-y-6 opacity-10"></div>
            <img 
              src={tanker1} 
              alt="Shivsagar Jal Seva Tanker" 
              className="relative z-10 w-full aspect-[4/5] object-cover rounded-[2.5rem] shadow-2xl"
            />
            <div className="absolute -bottom-8 -left-8 bg-primary text-white p-8 rounded-3xl shadow-2xl z-20 border border-white/10">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                  <Shield size={32} />
                </div>
                <div>
                  <p className="font-black text-2xl font-serif">100% Trusted</p>
                  <p className="text-white/70 font-medium">Local Nashik Business</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-32">
          <div className="bg-primary text-white p-8 rounded-3xl text-center shadow-lg">
            <p className="text-5xl font-black text-accent mb-2">10+</p>
            <p className="font-medium text-white/80 uppercase tracking-wider text-sm">वर्षांचा अनुभव</p>
            <p className="font-medium text-white/60 text-xs mt-1">Years Experience</p>
          </div>
          <div className="bg-primary text-white p-8 rounded-3xl text-center shadow-lg">
            <p className="text-5xl font-black text-accent mb-2">5000+</p>
            <p className="font-medium text-white/80 uppercase tracking-wider text-sm">समाधानी ग्राहक</p>
            <p className="font-medium text-white/60 text-xs mt-1">Happy Clients</p>
          </div>
          <div className="bg-primary text-white p-8 rounded-3xl text-center shadow-lg">
            <p className="text-5xl font-black text-accent mb-2">24/7</p>
            <p className="font-medium text-white/80 uppercase tracking-wider text-sm">उपलब्धता</p>
            <p className="font-medium text-white/60 text-xs mt-1">Availability</p>
          </div>
          <div className="bg-primary text-white p-8 rounded-3xl text-center shadow-lg">
            <p className="text-5xl font-black text-accent mb-2">#1</p>
            <p className="font-medium text-white/80 uppercase tracking-wider text-sm">विश्वासार्हतेत</p>
            <p className="font-medium text-white/60 text-xs mt-1">In Reliability</p>
          </div>
        </div>

        {/* Why Us Grid */}
        <div className="mb-32">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-primary font-serif mb-2">शिवसागरचा फायदा</h2>
            <p className="text-xl font-semibold text-muted-foreground">The Shivsagar Advantage</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-3xl p-10 shadow-md border border-gray-100 hover:shadow-xl transition-shadow text-center">
              <div className="w-20 h-20 mx-auto bg-primary text-white rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                <Clock size={40} />
              </div>
              <p className="text-accent font-bold text-sm mb-1">नेहमी उपलब्ध</p>
              <h3 className="text-2xl font-bold text-primary mb-4 font-serif">Always Open</h3>
              <p className="text-muted-foreground text-lg">Water emergencies don't wait for business hours. Neither do we. Call us anytime, day or night.</p>
            </div>
            
            <div className="bg-white rounded-3xl p-10 shadow-md border border-gray-100 hover:shadow-xl transition-shadow text-center">
              <div className="w-20 h-20 mx-auto bg-secondary text-white rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                <MapPin size={40} />
              </div>
              <p className="text-accent font-bold text-sm mb-1">स्थानिक तज्ञ</p>
              <h3 className="text-2xl font-bold text-primary mb-4 font-serif">Local Experts</h3>
              <p className="text-muted-foreground text-lg">Based on Trimbak Road, we know Nashik's routes intimately, ensuring the fastest possible delivery to your door.</p>
            </div>
            
            <div className="bg-white rounded-3xl p-10 shadow-md border border-gray-100 hover:shadow-xl transition-shadow text-center">
              <div className="w-20 h-20 mx-auto bg-accent text-white rounded-2xl flex items-center justify-center mb-8 shadow-inner">
                <Award size={40} />
              </div>
              <p className="text-accent font-bold text-sm mb-1">सर्वोत्तम रेटिंग</p>
              <h3 className="text-2xl font-bold text-primary mb-4 font-serif">Top Rated</h3>
              <p className="text-muted-foreground text-lg">Our commitment to service has earned us a loyal customer base and outstanding word-of-mouth reputation.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative rounded-[3rem] overflow-hidden shadow-2xl">
          <div className="absolute inset-0">
            <img src={tanker3} alt="Fleet" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-primary/90 mix-blend-multiply"></div>
          </div>
          
          <div className="relative z-10 py-24 px-8 text-center text-white">
            <Droplets className="mx-auto mb-8 text-secondary" size={64} />
            <h2 className="text-4xl md:text-5xl font-black mb-3 font-serif drop-shadow-lg">
              नाशिकमध्ये सर्वोत्तम जलवितरण अनुभव घ्या
            </h2>
            <p className="text-2xl text-white/70 font-semibold mb-4">Experience the Best Water Delivery in Nashik</p>
            <p className="text-xl text-white/80 max-w-2xl mx-auto mb-10 font-medium">
              Join thousands of satisfied customers who trust Shivsagar Jal Seva for their water needs.
            </p>
            <a 
              href="tel:9881883141"
              className="inline-block bg-accent hover:bg-accent/90 text-white font-bold text-xl px-12 py-5 rounded-full transition-transform hover:scale-105 shadow-[0_0_40px_rgba(249,115,22,0.4)]"
            >
              Call Now: 098818 83141
            </a>
          </div>
        </div>

      </section>
    </div>
  );
}
