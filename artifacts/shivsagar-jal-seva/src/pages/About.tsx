import { Shield, Clock, MapPin, CheckCircle2 } from "lucide-react";
import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-6 font-serif">About Shivsagar Jal Seva</h1>
          <p className="text-xl text-muted-foreground">
            Nashik's most trusted water tanker supplier, delivering life's most essential resource whenever and wherever you need it.
          </p>
        </div>

        {/* Main Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-2 md:order-1">
            <h2 className="text-3xl font-bold text-primary mb-6 font-serif">A Legacy of Reliability</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              Located on Trimbak Road, Shivsagar Jal Seva has built a strong reputation as Nashik's premier water delivery service. When municipal supplies face interruptions or when new construction demands large volumes of water, our orange TATA trucks are a welcome sight.
            </p>
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              We understand that water is an urgent necessity, which is why we operate <strong className="text-primary">24 hours a day, 7 days a week</strong>. Day or night, holiday or weekend, if you need water, Shivsagar Jal Seva will deliver.
            </p>
            
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-secondary mt-1 flex-shrink-0" />
                <p className="font-medium text-gray-800">Clean, verified water sources for safety</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-secondary mt-1 flex-shrink-0" />
                <p className="font-medium text-gray-800">Well-maintained fleet preventing contamination</p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="text-secondary mt-1 flex-shrink-0" />
                <p className="font-medium text-gray-800">Courteous staff and professional drivers</p>
              </div>
            </div>
          </div>
          
          <div className="order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 bg-accent rounded-3xl transform translate-x-4 translate-y-4 opacity-20"></div>
              <img 
                src={tanker1} 
                alt="Shivsagar Jal Seva Tanker" 
                className="relative z-10 w-full h-auto rounded-3xl shadow-xl object-cover aspect-square"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-2xl shadow-xl z-20">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-blue-50 text-primary rounded-full flex items-center justify-center">
                    <Shield size={24} />
                  </div>
                  <div>
                    <p className="font-bold text-lg text-primary">100% Trusted</p>
                    <p className="text-sm text-muted-foreground">Local Business</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Why Us Cards */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 mb-20">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-primary text-white rounded-2xl flex items-center justify-center mb-6">
                <Clock size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">24/7 Service</h3>
              <p className="text-muted-foreground">Water emergencies don't wait for business hours. Neither do we. Call us anytime, day or night.</p>
            </div>
            
            <div className="text-center relative">
              <div className="hidden md:block absolute top-8 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent -z-10"></div>
              <div className="w-16 h-16 mx-auto bg-secondary text-white rounded-2xl flex items-center justify-center mb-6">
                <MapPin size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Local Knowledge</h3>
              <p className="text-muted-foreground">Based on Trimbak Road, we know Nashik's routes intimately, ensuring the fastest possible delivery to your door.</p>
            </div>
            
            <div className="text-center">
              <div className="w-16 h-16 mx-auto bg-accent text-white rounded-2xl flex items-center justify-center mb-6">
                <CheckCircle2 size={32} />
              </div>
              <h3 className="text-xl font-bold text-primary mb-3">Excellent Reviews</h3>
              <p className="text-muted-foreground">Our commitment to service has earned us a loyal customer base and outstanding word-of-mouth reputation.</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="relative rounded-3xl overflow-hidden shadow-2xl">
          <div className="absolute inset-0">
            <img src={tanker3} alt="Fleet" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-primary/90 mix-blend-multiply"></div>
          </div>
          
          <div className="relative z-10 py-16 px-8 text-center text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 font-serif">Experience the Best Water Delivery in Nashik</h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
              Join hundreds of satisfied customers who trust Shivsagar Jal Seva for their water needs.
            </p>
            <a 
              href="tel:9881883141"
              className="inline-block bg-accent hover:bg-accent/90 text-white font-bold text-lg px-8 py-4 rounded-xl transition-transform hover:scale-105 shadow-lg"
            >
              Call Now: 098818 83141
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
