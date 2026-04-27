"use client"

import Image from "next/image"
import { useState } from "react"
import { Cog, Flame, Building2, X } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const services = [
  {
    icon: Cog,
    title: "Fabricación",
    description: "Fabricación de estructuras metálicas, tanques, ductos y componentes industriales.",
    image: "/images/fabrication.jpg",
    details: [
      "Puentes peatonales y vehiculares",
      "Estructuras metálicas para naves industriales",
      "Tanques de almacenamiento",
      "Ductos y sistemas de ventilación",
      "Plataformas y escaleras industriales",
      "Soportes y bases para maquinaria",
      "Racks y estructuras de almacenamiento",
      "Cercas y portones industriales",
    ],
  },
  {
    icon: Flame,
    title: "Soldadura",
    description: "Servicios de soldadura especializada para diferentes tipos de materiales y aplicaciones.",
    image: "/images/welding-closeup.jpg",
    details: [
      "Soldadura TIG (GTAW)",
      "Soldadura MIG/MAG (GMAW)",
      "Soldadura con electrodo revestido (SMAW)",
      "Soldadura de acero inoxidable",
      "Soldadura de aluminio",
      "Reparación de piezas industriales",
      "Soldadura de tuberías a presión",
      "Soldadura estructural certificada",
    ],
  },
  {
    icon: Building2,
    title: "Instalaciones Industriales",
    description: "Instalación y montaje de equipos y estructuras en sitio.",
    image: "/images/industrial-installation.jpg",
    details: [
      "Montaje de estructuras metálicas",
      "Instalación de tuberías industriales",
      "Montaje de equipos y maquinaria",
      "Instalación de sistemas de ductos",
      "Montaje de tanques y recipientes",
      "Instalación de plataformas y pasarelas",
      "Mantenimiento industrial en sitio",
      "Desmontaje y reubicación de equipos",
    ],
  },
]

export function Services() {
  const [selectedService, setSelectedService] = useState<typeof services[0] | null>(null)

  return (
    <section id="servicios" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Pailería Industrial y Servicios Industriales
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {services.map((service) => (
            <button
              key={service.title}
              onClick={() => setSelectedService(service)}
              className="group relative overflow-hidden rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-lg transition-all duration-300 text-left"
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
              </div>

              {/* Content */}
              <div className="p-6 relative">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <service.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground text-sm">
                      {service.description}
                    </p>
                  </div>
                </div>
                <div className="mt-4 text-primary text-sm font-medium flex items-center gap-1">
                  Ver servicios
                  <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Service Detail Dialog */}
      <Dialog open={!!selectedService} onOpenChange={() => setSelectedService(null)}>
        <DialogContent className="sm:max-w-md bg-background border-border">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3 text-foreground">
              {selectedService && (
                <>
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <selectedService.icon className="w-5 h-5 text-primary" />
                  </div>
                  {selectedService.title}
                </>
              )}
            </DialogTitle>
          </DialogHeader>
          <div className="mt-4">
            <ul className="space-y-3">
              {selectedService?.details.map((detail, index) => (
                <li key={index} className="flex items-start gap-3 text-foreground">
                  <div className="w-2 h-2 bg-primary rounded-full mt-2 shrink-0" />
                  <span>{detail}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 pt-4 border-t border-border">
            <a
              href="https://wa.me/528441853697?text=Hola,%20me%20interesa%20información%20sobre%20sus%20servicios"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3 px-6 rounded-lg transition-colors"
            >
              Solicitar Cotización
            </a>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
