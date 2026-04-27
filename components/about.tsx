import { Wrench, Shield, Users } from "lucide-react"

export function About() {
  return (
    <section id="nosotros" className="py-20 md:py-28 bg-card">
      <div className="container mx-auto px-4 max-w-5xl">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="w-16 h-1 bg-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Sobre Nosotros
          </h2>
        </div>

        {/* Main Description */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
            Somos una empresa dedicada a la pailería industrial y servicios industriales 
            en Saltillo, Coahuila. Ofrecemos soluciones de fabricación, soldadura, maquinado 
            e instalaciones para la industria regional, con un enfoque en trabajo de calidad 
            y atención personalizada.
          </p>
        </div>

        {/* Values */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Wrench className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Trabajo Especializado</h3>
            <p className="text-muted-foreground">
              Experiencia en diversos proyectos de fabricación y soldadura industrial.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Shield className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Compromiso</h3>
            <p className="text-muted-foreground">
              Nos enfocamos en entregar trabajos de calidad y cumplir con los tiempos acordados.
            </p>
          </div>

          <div className="text-center p-6">
            <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">Atención Directa</h3>
            <p className="text-muted-foreground">
              Comunicación directa y personal para entender sus necesidades.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
