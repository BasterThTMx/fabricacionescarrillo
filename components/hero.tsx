import Image from "next/image"
import { MessageCircle } from "lucide-react"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-welding.jpg"
          alt="Trabajo de soldadura industrial"
          fill
          className="object-cover"
          priority
        />
        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-background" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Orange accent line */}
        <div className="w-24 h-1 bg-primary mx-auto mb-8" />
        
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight text-balance">
          Proyectos y Fabricaciones Carrillo
        </h1>
        
        <p className="text-xl md:text-2xl text-primary mb-6 font-semibold drop-shadow-lg">
          Pailería Industrial en Saltillo
        </p>

        <p className="text-white text-lg mb-10 max-w-2xl mx-auto drop-shadow-md">
          Servicios industriales de calidad para la industria regional
        </p>

        {/* WhatsApp Button */}
        <a
          href="https://wa.me/528441853697"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-[#25D366]/25"
        >
          <MessageCircle className="w-6 h-6" />
          Contactar por WhatsApp
        </a>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-primary rounded-full" />
        </div>
      </div>
    </section>
  )
}
