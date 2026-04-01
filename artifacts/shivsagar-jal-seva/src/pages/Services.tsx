import { Home as HomeIcon, Building2, Building, AlertTriangle, Droplets, Phone } from "lucide-react";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";

export default function Services() {
  const services = [
    {
      icon: <HomeIcon size={40} />,
      title: "Residential Water Supply",
      description: "Fast delivery for homes, apartments, and societies during municipal water cuts or for regular storage tank filling. We ensure the water is clean and safe for daily household use.",
      color: "bg-blue-50 text-blue-600 border-blue-100"
    },
    {
      icon: <Building size={40} />,
      title: "Construction Water Supply",
      description: "High-volume water delivery for construction sites, curing processes, and civil works. We coordinate with site managers to ensure uninterrupted workflow with timely deliveries.",
      color: "bg-orange-50 text-orange-600 border-orange-100"
    },
    {
      icon: <Building2 size={40} />,
      title: "Commercial Supply",
      description: "Reliable daily or weekly scheduled water supply for hotels, restaurants, hospitals, schools, and offices. Keep your business running smoothly without water interruptions.",
      color: "bg-teal-50 text-teal-600 border-teal-100"
    },
    {
      icon: <AlertTriangle size={40} />,
      title: "Emergency Water Supply",
      description: "24/7 rapid response delivery for unexpected water shortages, events, weddings, or industrial emergencies. When you need water urgently, we are just one call away.",
      color: "bg-red-50 text-red-600 border-red-100"
    }
  ];

  return (
    <div className="min-h-screen bg-background pt-8 pb-20">
      {/* Header */}
      <div className="bg-primary text-white py-16 md:py-24 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img src={tanker2} alt="Background" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
          <Droplets size={48} className="mx-auto mb-6 text-secondary" />
          <h1 className="text-4xl md:text-5xl font-extrabold mb-6 font-serif">Our Services</h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto">
            Comprehensive water delivery solutions tailored for every need in Nashik. Fast, clean, and completely reliable.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-6">
        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-20">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group"
            >
              <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mb-6 border ${service.color} group-hover:scale-110 transition-transform`}>
                {service.icon}
              </div>
              <h2 className="text-2xl font-bold text-primary mb-4 font-serif">{service.title}</h2>
              <p className="text-gray-600 text-lg leading-relaxed mb-6">
                {service.description}
              </p>
              <a 
                href="tel:9881883141" 
                className="inline-flex items-center gap-2 text-primary font-bold hover:text-accent transition-colors"
              >
                Book this service <Phone size={16} />
              </a>
            </div>
          ))}
        </div>

        {/* Banner */}
        <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-4 font-serif">Need a Custom Delivery Schedule?</h3>
            <p className="text-gray-600 text-lg max-w-xl">
              We offer flexible contracts for businesses and large societies that require regular, ongoing water supply. Contact us to discuss your specific requirements.
            </p>
          </div>
          <a 
            href="tel:9881883141"
            className="flex-shrink-0 bg-primary hover:bg-primary/90 text-white font-bold px-8 py-4 rounded-xl transition-transform hover:scale-105"
          >
            Call 098818 83141
          </a>
        </div>
      </div>
    </div>
  );
}
