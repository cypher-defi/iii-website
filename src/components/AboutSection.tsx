"use client";

import { Layers, Globe } from "lucide-react";
import AnimateOnScroll from "./AnimateOnScroll";

export default function AboutSection() {
  return (
    <section id="nosotros" className="py-24 px-6 md:px-12 bg-white">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-4">
            <AnimateOnScroll animation="fade-in-up">
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight leading-none mb-8 text-[#0E0E0E]">
                Fabricantes líderes, cerca de su operación.
              </h2>
            </AnimateOnScroll>
          </div>
          <div className="lg:col-span-8 space-y-12">
            <AnimateOnScroll animation="fade-in-up" delay={100}>
              <div className="text-lg md:text-xl text-[#0E0E0E] leading-relaxed">
                <p className="mb-8">
                  Representamos a compañías de reconocido prestigio en acero,
                  cobre, cemento, cal e industria petroquímica.
                </p>
                <p className="text-[#6B6B6B]">
                  En más de 25 años en el mercado nacional e internacional, hemos
                  construido relaciones basadas en la confiabilidad y el
                  compromiso con nuestros clientes.
                </p>
              </div>
            </AnimateOnScroll>

            {/* Founder Block */}
            <AnimateOnScroll animation="fade-in-up" delay={200}>
              <div className="bg-[#EDEDED] p-8 md:p-12 rounded-xl">
                <p className="text-lg text-[#0E0E0E] font-medium mb-6">
                  &ldquo;Nuestra empresa es dirigida por su fundador, un
                  profesional con más de 40 años de trayectoria en procesos
                  productivos claves para la industria a nivel mundial.&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-px w-8 bg-[#6B6B6B]"></div>
                  <span className="text-xs font-semibold uppercase tracking-wide text-[#6B6B6B]">
                    Dirección General
                  </span>
                </div>
              </div>
            </AnimateOnScroll>

            {/* Key Attributes Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8 border-t border-[#EDEDED]">
              <AnimateOnScroll animation="fade-in-up" delay={300}>
                <div>
                  <div className="mb-4 text-[#DA2428]">
                    <Layers className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">
                    Integración tecnológica
                  </h3>
                  <p className="text-[#6B6B6B] leading-relaxed text-sm">
                    Integramos tecnologías, servicios y productos de las empresas
                    que representamos.
                  </p>
                </div>
              </AnimateOnScroll>
              <AnimateOnScroll animation="fade-in-up" delay={400}>
                <div>
                  <div className="mb-4 text-[#DA2428]">
                    <Globe className="w-7 h-7" strokeWidth={1.5} />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Puente global</h3>
                  <p className="text-[#6B6B6B] leading-relaxed text-sm">
                    Un puente confiable entre la industria local y las mejores
                    soluciones internacionales.
                  </p>
                </div>
              </AnimateOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
