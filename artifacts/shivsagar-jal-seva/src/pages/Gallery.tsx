import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";
import tanker4 from "@assets/2025-12-12_1775054533357.webp";

const images = [
  {
    src: tanker4,
    alt: "Shivsagar Jal Seva branded TATA tanker — close-up of शिवसागर जलसेवा lettering",
    label: "Our Branded Fleet",
    description: "Our TATA tanker proudly displaying the शिवसागर जलसेवा name — a trusted sight across Nashik.",
    span: "col-span-2 row-span-2",
  },
  {
    src: tanker2,
    alt: "Shivsagar Jal Seva orange water tanker at a residential building",
    label: "Residential Delivery",
    description: "Delivering fresh water to residential apartments and societies across Nashik.",
    span: "",
  },
  {
    src: tanker1,
    alt: "Shivsagar Jal Seva water tanker at a delivery location",
    label: "City Delivery Service",
    description: "Our tanker on a busy delivery day in the heart of Nashik city.",
    span: "",
  },
  {
    src: tanker3,
    alt: "Shivsagar Jal Seva team with their tanker",
    label: "Our Dedicated Team",
    description: "The people behind every delivery — professional, courteous, and always on time.",
    span: "col-span-2",
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = (index: number) => setLightbox(index);
  const closeLightbox = () => setLightbox(null);

  const prev = () => {
    if (lightbox === null) return;
    setLightbox((lightbox - 1 + images.length) % images.length);
  };

  const next = () => {
    if (lightbox === null) return;
    setLightbox((lightbox + 1) % images.length);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Header */}
      <section className="bg-primary pt-32 pb-20 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
        </div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">Our Fleet</p>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg">
            Gallery
          </h1>
          <p className="text-xl text-white/80 font-medium max-w-2xl mx-auto">
            Real photos of our orange TATA tankers — the dependable face of Shivsagar Jal Seva across Nashik.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-[#0d2240] py-6">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 text-white text-center">
          <div>
            <p className="text-3xl font-black text-accent">5000+</p>
            <p className="text-white/70 text-sm font-medium uppercase tracking-wide">Happy Customers</p>
          </div>
          <div>
            <p className="text-3xl font-black text-accent">10+</p>
            <p className="text-white/70 text-sm font-medium uppercase tracking-wide">Years of Service</p>
          </div>
          <div>
            <p className="text-3xl font-black text-accent">24/7</p>
            <p className="text-white/70 text-sm font-medium uppercase tracking-wide">Active Fleet</p>
          </div>
        </div>
      </div>

      {/* Gallery Grid — Featured Mosaic */}
      <section className="py-20 container mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
            शिवसागर जलसेवा — In Action
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every photo is from a real delivery. These are the trucks that show up when you call — rain or shine, day or night.
          </p>
        </div>

        {/* Desktop: Mosaic / Mobile: Stack */}
        <div className="hidden md:grid grid-cols-4 grid-rows-2 gap-5 h-[600px]">
          {images.map((img, i) => (
            <div
              key={i}
              data-testid={`gallery-card-${i}`}
              className={`group relative overflow-hidden rounded-2xl cursor-pointer shadow-lg hover:shadow-2xl transition-shadow duration-300 ${img.span}`}
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute inset-0 flex flex-col justify-end p-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="flex items-center gap-2 text-white/70 mb-2 text-xs uppercase tracking-widest font-semibold">
                  <ZoomIn size={14} />
                  Click to enlarge
                </div>
                <h3 className="text-white text-xl font-black">{img.label}</h3>
                <p className="text-white/80 text-sm mt-1 leading-snug">{img.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: Simple 2-col grid */}
        <div className="grid md:hidden grid-cols-1 sm:grid-cols-2 gap-5">
          {images.map((img, i) => (
            <div
              key={i}
              data-testid={`gallery-card-mobile-${i}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer shadow-lg"
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <p className="text-white font-bold text-sm">{img.label}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-8">
          Click any photo to view in full size
        </p>
      </section>

      {/* Brand Note */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="inline-block bg-primary/5 border border-primary/10 rounded-2xl px-8 py-6 mb-8">
            <p className="text-3xl md:text-5xl font-black text-primary tracking-wide">
              शिवसागर जलसेवा
            </p>
            <p className="text-accent font-bold text-lg mt-2 uppercase tracking-widest">
              Nashik's Trusted Water Tanker Service
            </p>
          </div>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Every orange tanker you see on the streets of Nashik bearing our name is a promise — clean water, delivered fast, at fair prices.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-accent to-orange-400 text-center px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 drop-shadow">
            पाण्याची गरज आहे? आत्ताच कॉल करा!
          </h2>
          <p className="text-white/90 text-lg mb-10 font-medium">
            Available 24/7 · Fast Delivery · Clean Water
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:9881883141"
              data-testid="gallery-cta-call"
              className="inline-flex items-center justify-center gap-3 bg-primary text-white font-black text-lg px-10 py-4 rounded-full shadow-xl hover:scale-105 transition-transform"
            >
              <Phone size={20} />
              Call Now: 098818 83141
            </a>
            <a
              href="https://wa.me/919881883141"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="gallery-cta-whatsapp"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white font-black text-lg px-10 py-4 rounded-full shadow-xl hover:scale-105 transition-transform"
            >
              <SiWhatsapp size={20} />
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white/60 hover:text-white z-10 p-2 hover:bg-white/10 rounded-full transition-colors"
            onClick={closeLightbox}
            data-testid="lightbox-close"
          >
            <X size={36} />
          </button>

          <button
            className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white z-10 p-3 hover:bg-white/10 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            data-testid="lightbox-prev"
          >
            <ChevronLeft size={40} />
          </button>
          <button
            className="absolute right-3 top-1/2 -translate-y-1/2 text-white/60 hover:text-white z-10 p-3 hover:bg-white/10 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); next(); }}
            data-testid="lightbox-next"
          >
            <ChevronRight size={40} />
          </button>

          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />
            <div className="text-center pt-5">
              <p className="text-white font-black text-xl">{images[lightbox].label}</p>
              <p className="text-white/60 text-sm mt-1">{images[lightbox].description}</p>
              <p className="text-white/40 text-xs mt-3">{lightbox + 1} / {images.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
