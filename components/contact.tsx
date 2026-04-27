import { Phone, MessageCircle, MapPin } from "lucide-react"

export function Contact() {
  return (
    <section id="contacto" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Contacto
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Contáctenos para cotizaciones y consultas
          </p>
        </div>

        {/* Contact Info */}
        <div className="max-w-2xl mx-auto">
          <div className="bg-card rounded-xl p-8 md:p-12 border border-border">
            {/* Phone/WhatsApp */}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <Phone className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-1">Teléfono y WhatsApp</p>
                <p className="text-2xl md:text-3xl font-bold text-foreground">844 185 36 97</p>
              </div>
            </div>

            {/* Location */}
            <div className="flex items-center gap-4 mb-10">
              <div className="w-14 h-14 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <div>
                <p className="text-muted-foreground text-sm mb-1">Ubicación</p>
                <p className="text-xl font-semibold text-foreground">Saltillo, Coahuila</p>
              </div>
            </div>

            {/* WhatsApp Button */}
            <a
              href="https://wa.me/528441853697"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#20bd5a] text-white font-semibold px-8 py-4 rounded-lg text-lg transition-all duration-300 hover:scale-[1.02] shadow-lg hover:shadow-[#25D366]/25"
            >
              <MessageCircle className="w-6 h-6" />
              Enviar mensaje por WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
