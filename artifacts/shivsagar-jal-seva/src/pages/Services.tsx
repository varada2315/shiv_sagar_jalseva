import { Home as HomeIcon, Building2, Building, AlertTriangle, Phone, CheckCircle2 } from "lucide-react";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";
import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker4 from "@assets/2025-12-12_1775054533357.webp";

export default function Services() {
  const services = [
    {
      icon: <HomeIcon size={40} className="text-white" />,
      titleMr: "घरगुती पाणी पुरवठा",
      title: "Residential Water Supply",
      description: "Fast delivery for homes, apartments, and societies during municipal water cuts or for regular storage tank filling. We ensure the water is clean and safe for daily household use.",
      img: tanker2
    },
    {
      icon: <Building size={40} className="text-white" />,
      titleMr: "बांधकाम पाणी पुरवठा",
      title: "Construction Water Supply",
      description: "High-volume water delivery for construction sites, curing processes, and civil works. We coordinate with site managers to ensure uninterrupted workflow with timely deliveries.",
      img: tanker4
    },
    {
      icon: <Building2 size={40} className="text-white" />,
      titleMr: "व्यावसायिक पाणी पुरवठा",
      title: "Commercial Supply",
      description: "Reliable daily or weekly scheduled water supply for hotels, restaurants, hospitals, schools, and offices. Keep your business running smoothly without water interruptions.",
      img: tanker1
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <section className="relative py-32 overflow-hidden bg-primary">
        <div className="absolute inset-0 z-0">
          <img src={tanker2} alt="Services Hero" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <h1 className="text-5xl md:text-6xl font-black text-white font-serif mb-2 drop-shadow-md">आमच्या सेवा</h1>
          <p className="text-2xl md:text-3xl text-white/70 font-semibold mb-6">Our Services</p>
          <p className="text-xl text-white/80 max-w-2xl mx-auto font-medium">
            Professional water tanker solutions for Nashik's residential, commercial, and industrial needs.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl cursor-pointer"
              >
                <img
                  src={service.img}
                  alt={service.title}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/80 to-primary/20 opacity-90 transition-opacity group-hover:opacity-95"></div>
                
                <div className="absolute inset-0 p-8 flex flex-col">
                  <div className="w-16 h-16 bg-accent rounded-2xl flex items-center justify-center mb-auto shadow-lg transform transition-transform group-hover:-translate-y-2">
                    {service.icon}
                  </div>
                  
                  <div>
                    <p className="text-accent font-bold text-sm mb-1">{service.titleMr}</p>
                    <h2 className="text-3xl font-bold text-white mb-4 font-serif">{service.title}</h2>
                    <p className="text-white/80 text-lg leading-relaxed mb-6">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-8 hidden group-hover:block animate-in fade-in slide-in-from-bottom-4">
                      <li className="flex items-center gap-2 text-white/90 font-medium">
                        <CheckCircle2 size={16} className="text-accent" /> Available 24/7
                      </li>
                      <li className="flex items-center gap-2 text-white/90 font-medium">
                        <CheckCircle2 size={16} className="text-accent" /> Fast Delivery
                      </li>
                    </ul>
                    <a 
                      href="tel:9881883141" 
                      className="inline-flex items-center gap-3 text-accent font-bold hover:text-white transition-colors text-lg"
                    >
                      Book this service <Phone size={20} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Emergency Banner */}
          <div className="mt-24 bg-primary rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 border border-white/10">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
            <div className="relative z-10 flex items-start gap-6">
              <div className="w-16 h-16 bg-red-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg animate-pulse">
                <AlertTriangle size={32} className="text-white" />
              </div>
              <div>
                <p className="text-accent font-bold text-sm mb-1">आणीबाणी पाणी पुरवठा?</p>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3 font-serif">Emergency Water Supply?</h3>
                <p className="text-white/70 text-lg max-w-xl">
                  Unexpected shortage? We prioritize emergency deliveries across Nashik. Call us immediately for rapid dispatch.
                </p>
              </div>
            </div>
            <a 
              href="tel:9881883141"
              className="relative z-10 flex-shrink-0 bg-accent hover:bg-accent/90 text-white font-bold text-xl px-10 py-5 rounded-xl transition-transform hover:scale-105 shadow-xl shadow-accent/20"
            >
              Call 098818 83141
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
