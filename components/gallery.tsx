import Image from "next/image";

const images = [
  {
    src: "/images/image.png",
    alt: "Trabajo de tolva",
  },
  {
    src: "/images/image2.jpg",
    alt: "Fabricación de techo en hornos",
  },
  {
    src: "/images/rack.jpg",
    alt: "Rack para planta Draxtron",
  },
  {
    src: "/images/pasillo.jpg",
    alt: "Fabricacion de pasillo",
  },
];

export function Gallery() {
  return (
    <section id="galeria" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nuestro Trabajo
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Imágenes de trabajos industriales y procesos de fabricación
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {images.map((image, index) => (
            <div
              key={index}
              className="relative aspect-square overflow-hidden rounded-lg group"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-300" />
              <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <p className="text-white text-sm font-medium">{image.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
