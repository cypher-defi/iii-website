"use client";

import Logo from "./Logo";
import AnimateOnScroll from "./AnimateOnScroll";

export default function Footer() {
  return (
    <footer className="bg-[#0E0E0E] text-white pt-24 pb-12 px-6 md:px-12 border-t border-[#333]">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <AnimateOnScroll animation="fade-in-up" className="col-span-1 lg:col-span-1">
            <Logo variant="footer" />
            <div className="text-white/60 text-sm leading-relaxed">
              Inversiones Industriales Ibarra.
              <br />
              Compromiso con la excelencia industrial y el desarrollo
              tecnológico desde hace más de 25 años.
            </div>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-in-up" delay={100}>
            <h3 className="text-lg font-semibold mb-6">Navegación</h3>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#nosotros"
                  className="hover:text-white transition-colors"
                >
                  Nosotros
                </a>
              </li>
              <li>
                <a
                  href="#industrias"
                  className="hover:text-white transition-colors"
                >
                  Industrias
                </a>
              </li>
              <li>
                <a
                  href="#partners"
                  className="hover:text-white transition-colors"
                >
                  Partners
                </a>
              </li>
              <li>
                <a
                  href="#seminario"
                  className="hover:text-white transition-colors"
                >
                  Seminario
                </a>
              </li>
              <li>
                <a
                  href="#contacto"
                  className="hover:text-white transition-colors"
                >
                  Contacto
                </a>
              </li>
            </ul>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-in-up" delay={200}>
            <h3 className="text-lg font-semibold mb-6">Industrias</h3>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>
                <a href="#industria-acero" className="hover:text-white transition-colors">
                  Acero
                </a>
              </li>
              <li>
                <a href="#industria-cobre" className="hover:text-white transition-colors">
                  Cobre
                </a>
              </li>
              <li>
                <a href="#industria-cemento" className="hover:text-white transition-colors">
                  Cemento
                </a>
              </li>
              <li>
                <a href="#industria-cal" className="hover:text-white transition-colors">
                  Cal
                </a>
              </li>
            </ul>
          </AnimateOnScroll>

          <AnimateOnScroll animation="fade-in-up" delay={300}>
            <h3 className="text-lg font-semibold mb-6">Legal</h3>
            <ul className="space-y-3 text-white/60 text-sm">
              <li>
                <a href="/terminos" className="hover:text-white transition-colors">
                  Términos y Condiciones
                </a>
              </li>
              <li>
                <a href="/privacidad" className="hover:text-white transition-colors">
                  Política de Privacidad
                </a>
              </li>
            </ul>
          </AnimateOnScroll>
        </div>

        <AnimateOnScroll animation="fade-in-up" delay={400}>
          <div className="pt-8 border-t border-[#333] flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/60">
            {/* shortcut: the static homepage renders the year at build time, so it
                updates on the next deploy; move it client-side if deploys get rarer than yearly */}
            <div suppressHydrationWarning>
              &copy; {new Date().getFullYear()} Inversiones Industriales Ibarra.
              Todos los derechos reservados.
            </div>
          </div>
        </AnimateOnScroll>
      </div>
    </footer>
  );
}
