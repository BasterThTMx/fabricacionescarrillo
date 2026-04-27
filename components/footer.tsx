import { WelderIcon } from "./welder-icon"

export function Footer() {
  return (
    <footer className="bg-foreground border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <WelderIcon className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-background font-semibold">
              Proyectos y Fabricaciones Carrillo
            </span>
          </div>

          {/* Copyright */}
          <p className="text-background/60 text-sm">
            © {new Date().getFullYear()} Todos los derechos reservados
          </p>
        </div>
      </div>
    </footer>
  )
}
