import { useState } from "react";
import { X, ChevronLeft, ChevronRight, ZoomIn, Phone } from "lucide-react";
import { SiWhatsapp } from "react-icons/si";
import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";
import tanker4 from "@assets/2025-12-12_1775054533357.webp";
import aiTanker1 from "@assets/generated_images/ai_tanker1.png";
import aiTanker2 from "@assets/generated_images/ai_tanker2.png";
import aiTanker3 from "@assets/generated_images/ai_tanker3.png";
import aiTanker4 from "@assets/generated_images/ai_tanker4.png";

const realImages = [
  {
    src: tanker4,
    alt: "Shivsagar Jal Seva branded TATA tanker",
    label: "Our Fleet",
    description: "Our TATA tanker — the trusted face of Shivsagar Jal Seva across Nashik.",
  },
  {
    src: tanker2,
    alt: "Shivsagar Jal Seva orange water tanker at a residential building",
    label: "Residential Delivery",
    description: "Delivering fresh water to residential apartments and societies.",
  },
  {
    src: tanker1,
    alt: "Shivsagar Jal Seva water tanker at a delivery location",
    label: "City Delivery",
    description: "Our tanker on a busy delivery day in the heart of Nashik city.",
  },
  {
    src: tanker3,
    alt: "Shivsagar Jal Seva team with their tanker",
    label: "Our Team",
    description: "Professional, courteous, and always on time.",
  },
];

const aiImages = [
  {
    src: aiTanker1,
    alt: "Shivsagar Jal Seva Water Tanker at a residential building in Nashik",
    label: "Residential Service",
    description: "Our branded tanker parked at a Nashik residential colony, ready for delivery.",
  },
  {
    src: aiTanker2,
    alt: "Close-up of Shivsagar Jal Seva TATA Water Tanker branding",
    label: "TATA Tanker Close-Up",
    description: "A close look at our TATA truck proudly bearing the Shivsagar Jal Seva name.",
  },
  {
    src: aiTanker3,
    alt: "Shivsagar Jal Seva Water Tanker at a construction site delivery",
    label: "Construction Site Delivery",
    description: "Water supply to construction sites — reliable, fast, and in bulk.",
  },
  {
    src: aiTanker4,
    alt: "Shivsagar Jal Seva branded Water Tanker on Nashik road",
    label: "On the Road",
    description: "Our orange tanker — a familiar and trusted sight on Nashik's roads.",
  },
];

const images = [...realImages, ...aiImages];

function GalleryCard({ img, index, onClick }: { img: { src: string; alt: string; label: string; description: string }; index: number; onClick: () => void }) {
  return (
    <div
      data-testid={`gallery-card-${index}`}
      className="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-xl transition-shadow duration-300"
      onClick={onClick}
    >
      <img
        src={img.src}
        alt={img.alt}
        className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="absolute inset-0 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <div className="flex items-center gap-1.5 text-white/70 mb-1 text-[10px] uppercase tracking-widest font-semibold">
          <ZoomIn size={12} />
          Enlarge
        </div>
        <h3 className="text-white text-sm font-black leading-tight">{img.label}</h3>
      </div>
    </div>
  );
}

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
          <p className="text-secondary font-bold uppercase tracking-widest text-sm mb-4">आमचा ताफा / Our Fleet</p>
          <h1 className="text-5xl md:text-7xl font-black text-white mb-2 drop-shadow-lg">
            छायाचित्र दालन
          </h1>
          <p className="text-2xl md:text-3xl text-white/70 font-semibold mb-4">Gallery</p>
          <p className="text-xl text-white/80 font-medium max-w-2xl mx-auto">
            Real and AI-illustrated photos of our orange TATA tankers — the dependable face of Shivsagar Jal Seva across Nashik.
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

      {/* Gallery Grid */}
      <section className="py-20 container mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">
            शिवसागर जलसेवा — In Action
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Real and AI-illustrated views of our fleet and operations across Nashik.
          </p>
        </div>

        {/* Real Photos Section */}
        <div className="mb-4 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-accent inline-block"></span>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Our Real Fleet Photos</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {realImages.map((img, i) => (
            <GalleryCard key={i} img={img} index={i} onClick={() => openLightbox(i)} />
          ))}
        </div>

        {/* AI Gallery Section */}
        <div className="mb-4 flex items-center gap-3">
          <span className="h-1 w-8 rounded-full bg-secondary inline-block"></span>
          <h3 className="text-sm font-bold uppercase tracking-widest text-primary">Fleet Gallery</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {aiImages.map((img, i) => (
            <GalleryCard key={i + 4} img={img} index={i + 4} onClick={() => openLightbox(i + 4)} />
          ))}
        </div>

        <p className="text-center text-muted-foreground text-sm mt-10">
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
