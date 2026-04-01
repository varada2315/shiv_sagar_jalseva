import { Phone, MapPin, Clock, Mail, MessageSquare } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 font-serif">Contact Us</h1>
          <p className="text-xl text-muted-foreground">
            We are available 24/7 to fulfill your water requirements. Call or message us for immediate dispatch.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          
          {/* Contact Info Cards */}
          <div className="space-y-6">
            
            {/* Phone Card (Primary CTA) */}
            <div className="bg-primary text-white rounded-3xl p-8 shadow-xl relative overflow-hidden group">
              <div className="absolute -right-6 -top-6 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="flex items-start gap-6 relative z-10">
                <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center flex-shrink-0 shadow-inner">
                  <Phone size={32} className="text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-blue-100 mb-2 font-serif">Call Us Now (24/7)</h2>
                  <a href="tel:9881883141" className="text-4xl font-extrabold text-white hover:text-accent transition-colors block mb-4">
                    098818 83141
                  </a>
                  <p className="text-blue-100 font-medium">Fastest way to book a water tanker</p>
                </div>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                <MapPin size={32} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary mb-2 font-serif">Our Location</h2>
                <p className="text-lg text-gray-700 font-medium mb-1">Shivsagar Jal Seva</p>
                <p className="text-gray-600 leading-relaxed">
                  Trimbak Road,<br />
                  Nashik, Maharashtra<br />
                  India
                </p>
              </div>
            </div>

            {/* Hours Card */}
            <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 flex items-start gap-6">
              <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center flex-shrink-0">
                <Clock size={32} />
              </div>
              <div>
                <h2 className="text-xl font-bold text-primary mb-2 font-serif">Working Hours</h2>
                <p className="text-lg text-gray-700 font-medium mb-1">Open 24 Hours</p>
                <p className="text-gray-600">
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
              className="bg-[#25D366]/10 border border-[#25D366]/20 rounded-3xl p-6 flex items-center justify-between group hover:bg-[#25D366]/20 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#25D366] text-white rounded-xl flex items-center justify-center">
                  <SiWhatsapp size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Message on WhatsApp</h3>
                  <p className="text-sm text-gray-600">Share your location directly</p>
                </div>
              </div>
              <MessageSquare className="text-[#25D366] group-hover:translate-x-2 transition-transform" />
            </a>

          </div>

          {/* Map Embed */}
          <div className="bg-white p-2 rounded-3xl shadow-sm border border-gray-100 h-full min-h-[500px] flex flex-col">
            <div className="p-6 pb-4">
              <h2 className="text-2xl font-bold text-primary font-serif">Find Us in Nashik</h2>
            </div>
            <div className="w-full flex-1 rounded-2xl overflow-hidden bg-gray-100">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1m2!1m1!1s0x3bddeb6c8d76d4cd%3A0x6b63d76e4f9b8c0a!2sTrimbak%20Rd%2C%20Nashik%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                width="100%" 
                height="100%" 
                style={{ border: 0, minHeight: "400px" }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Shivsagar Jal Seva Location on Map"
              ></iframe>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
