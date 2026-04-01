import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import tanker1 from "@assets/2025-10-07_1775054533355.webp";
import tanker2 from "@assets/2025-09-14_1775054533356.webp";
import tanker3 from "@assets/2025-08-31_1775054533356.webp";
import tanker4 from "@assets/2025-12-12_1775054533357.webp";
import gen1 from "@assets/generated_images/gallery1.png";
import gen2 from "@assets/generated_images/gallery2.png";
import gen3 from "@assets/generated_images/gallery3.png";
import gen4 from "@assets/generated_images/gallery4.png";
import gen5 from "@assets/generated_images/gallery5.png";
import gen6 from "@assets/generated_images/gallery6.png";

const images = [
  { src: tanker1, alt: "Shivsagar Jal Seva tanker at a delivery site in Nashik", label: "City Delivery" },
  { src: tanker2, alt: "Orange TATA water tanker at a residential building", label: "Residential Supply" },
  { src: tanker3, alt: "Shivsagar Jal Seva team with tanker", label: "Our Team" },
  { src: tanker4, alt: "Shivsagar Jal Seva branded tanker truck", label: "Our Fleet" },
  { src: gen1, alt: "Water tanker delivering to apartment complex", label: "Apartment Delivery" },
  { src: gen2, alt: "Orange tanker truck on Nashik road", label: "On The Road" },
  { src: gen3, alt: "Tanker supplying water at construction site", label: "Construction Supply" },
  { src: gen4, alt: "Front view of water delivery truck", label: "Service Vehicle" },
  { src: gen5, alt: "Tanker at residential society", label: "Society Supply" },
  { src: gen6, alt: "Water tanker on Trimbak Road", label: "Trimbak Road Route" },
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
          <h1 className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-lg">
            Gallery
          </h1>
          <p className="text-xl text-white/80 font-medium max-w-2xl mx-auto">
            A look at our fleet, our work, and our presence across Nashik. Reliable orange tankers, always ready.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="bg-[#0d2240] py-6">
        <div className="container mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16 text-white text-center">
          <div>
            <p className="text-3xl font-black text-accent">10+</p>
            <p className="text-white/70 text-sm font-medium uppercase tracking-wide">Photos</p>
          </div>
          <div>
            <p className="text-3xl font-black text-accent">24/7</p>
            <p className="text-white/70 text-sm font-medium uppercase tracking-wide">Active Fleet</p>
          </div>
          <div>
            <p className="text-3xl font-black text-accent">700+</p>
            <p className="text-white/70 text-sm font-medium uppercase tracking-wide">Deliveries Made</p>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <section className="py-20 container mx-auto px-4 md:px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-black text-primary mb-4">Our Fleet in Action</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Our orange TATA tankers are a familiar and trusted sight across Nashik — from Trimbak Road to every corner of the city.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {images.map((img, i) => (
            <div
              key={i}
              data-testid={`gallery-card-${i}`}
              className="group relative aspect-[4/3] overflow-hidden rounded-2xl cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500"
              onClick={() => openLightbox(i)}
            >
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/50 transition-all duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center gap-2 text-white">
                  <ZoomIn size={36} strokeWidth={1.5} />
                  <span className="text-sm font-bold uppercase tracking-wider">{img.label}</span>
                </div>
              </div>
              <div className="absolute bottom-0 left-0 right-0 px-4 py-3 bg-gradient-to-t from-black/70 to-transparent translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <p className="text-white text-sm font-semibold">{img.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-accent to-orange-400 text-center px-4">
        <div className="container mx-auto max-w-3xl">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4 drop-shadow">
            पाण्याची गरज आहे?
          </h2>
          <p className="text-white/90 text-lg mb-10 font-medium">Need water delivered? We're one call away — 24 hours, every day.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="tel:9881883141"
              data-testid="gallery-cta-call"
              className="inline-flex items-center justify-center gap-3 bg-primary text-white font-black text-lg px-10 py-4 rounded-full shadow-xl hover:scale-105 transition-transform"
            >
              Call Now: 098818 83141
            </a>
            <a
              href="https://wa.me/919881883141"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="gallery-cta-whatsapp"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white font-black text-lg px-10 py-4 rounded-full shadow-xl hover:scale-105 transition-transform"
            >
              WhatsApp Us
            </a>
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <button
            className="absolute top-4 right-4 text-white/80 hover:text-white z-10 p-2"
            onClick={closeLightbox}
            data-testid="lightbox-close"
          >
            <X size={36} />
          </button>

          <button
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 text-4xl font-light p-4 hover:bg-white/10 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            data-testid="lightbox-prev"
          >
            ‹
          </button>
          <button
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/80 hover:text-white z-10 text-4xl font-light p-4 hover:bg-white/10 rounded-full transition-colors"
            onClick={(e) => { e.stopPropagation(); next(); }}
            data-testid="lightbox-next"
          >
            ›
          </button>

          <div className="relative max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[lightbox].src}
              alt={images[lightbox].alt}
              className="w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
            />
            <div className="absolute bottom-0 left-0 right-0 text-center py-4">
              <p className="text-white font-bold text-lg drop-shadow">{images[lightbox].label}</p>
              <p className="text-white/60 text-sm mt-1">{lightbox + 1} / {images.length}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
