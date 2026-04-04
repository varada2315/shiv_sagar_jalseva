import { Phone, MapPin, Clock, MessageSquare } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <section className="bg-primary pt-32 pb-24 text-center px-4">
        <div className="container mx-auto max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-black text-white mb-3 font-serif drop-shadow-lg">
            आमच्याशी संपर्क करा
          </h1>
          <p className="text-2xl md:text-3xl text-white/70 font-semibold mb-6">Contact Us</p>
          <p className="text-xl text-white/80 font-medium">
            We are available 24/7 to fulfill your water requirements. Call or message us for immediate dispatch.
          </p>
        </div>
      </section>

      <section className="py-24 container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            
            {/* Phone Card (Primary CTA) */}
            <div className="bg-primary text-white rounded-3xl p-10 shadow-2xl relative overflow-hidden group">
              <div className="absolute -right-10 -top-10 w-48 h-48 bg-accent/20 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="flex items-start gap-8 relative z-10">
                <div className="w-20 h-20 bg-accent rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                  <Phone size={40} className="text-white animate-pulse" />
                </div>
                <div>
                  <p className="text-accent font-bold text-sm mb-1">आत्ताच कॉल करा (२४/७)</p>
                  <h2 className="text-2xl font-bold text-white/80 mb-2 font-serif">Call Us Now (24/7)</h2>
                  <a href="tel:9881883141" className="text-4xl md:text-5xl font-black text-white hover:text-accent transition-colors block mb-4 drop-shadow-md">
                    098818 83141
                  </a>
                  <p className="text-white/70 font-medium text-lg">Fastest way to book a water tanker</p>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center flex-shrink-0">
                <MapPin size={32} />
              </div>
              <div>
                <p className="text-accent font-bold text-sm mb-1">आमचे ठिकाण</p>
                <h2 className="text-2xl font-bold text-primary mb-2 font-serif">Our Location</h2>
                <p className="text-xl text-primary font-bold mb-1">Shivsagar Jal Seva</p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Trimbak Road,<br />
                  Nashik, Maharashtra<br />
                  India
                </p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center flex-shrink-0">
                <Clock size={32} />
              </div>
              <div>
                <p className="text-accent font-bold text-sm mb-1">कामाचे तास</p>
                <h2 className="text-2xl font-bold text-primary mb-2 font-serif">Working Hours</h2>
                <p className="text-xl text-primary font-bold mb-1">Open 24 Hours / २४ तास उपलब्ध</p>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  Monday to Sunday.<br />
                  We deliver on all holidays and weekends.
                </p>
              </div>
            </div>

            {/* WhatsApp Card */}
            <a 
              href="https://wa.me/919881883141" 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#25D366]/10 border border-[#25D366]/20 rounded-3xl p-8 flex items-center justify-between group hover:bg-[#25D366]/20 transition-colors shadow-sm"
            >
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-[#25D366] text-white rounded-2xl flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
                  <SiWhatsapp size={32} />
                </div>
                <div>
                  <p className="text-accent font-bold text-sm mb-1">WhatsApp करा</p>
                  <h3 className="font-bold text-2xl text-primary mb-1">WhatsApp Us</h3>
                  <p className="text-muted-foreground text-lg">Share your location directly</p>
                </div>
              </div>
              <MessageSquare className="text-[#25D366] group-hover:translate-x-2 transition-transform hidden sm:block" size={32} />
            </a>

          </div>

          {/* Map Embed */}
          <div className="bg-white p-4 rounded-3xl shadow-xl border border-gray-100 h-full min-h-[600px] flex flex-col">
            <div className="p-6 pb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-accent font-bold text-sm mb-1">नाशिकमध्ये आम्हाला शोधा</p>
                <h2 className="text-3xl font-black text-primary font-serif">Find Us in Nashik</h2>
              </div>
              <a
                href="https://maps.app.goo.gl/uVoA3gazowpXeNkL8"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="get-directions-link"
                className="flex-shrink-0 inline-flex items-center gap-2 bg-accent text-white font-bold text-sm px-4 py-2 rounded-full hover:scale-105 transition-transform shadow-md"
              >
                <MapPin size={16} />
                Get Directions
              </a>
            </div>
            <div className="w-full flex-1 rounded-2xl overflow-hidden bg-muted">
              <iframe 
                src="https://maps.google.com/maps?q=Shivsagar+Jal+Seva,+Trimbak+Road,+Nashik,+Maharashtra,+India&output=embed&z=15" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: "500px" }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Shivsagar Jal Seva Location on Map"
                className="w-full h-full"
              ></iframe>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
