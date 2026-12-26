import Image from "next/image";
import { inverseButtonClass } from "./buttonStyles";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="bg-[#DA2428] text-white pt-32 md:pt-40 pb-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Image */}
      <Image
        src="/assets/hero-industria.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-40"
        priority
      />

      <div className="max-w-[1400px] mx-auto relative z-10">
        {/* Hero Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.05] mb-8 text-white text-balance">
              Los mejores fabricantes del mundo,{" "}
              <span className="block text-[#0E0E0E]">para su industria.</span>
            </h1>
          </div>
          <div className="lg:col-span-4 pb-2">
            <p className="text-lg md:text-xl font-medium leading-relaxed text-white opacity-90 max-w-md border-l-2 border-[#0E0E0E] pl-6">
              Representamos a 17 empresas internacionales de refractarios,
              equipos e ingeniería para acero, cobre, cemento y cal. Más de 25
              años.
            </p>
            <a
              href="#contacto"
              className={`${inverseButtonClass} inline-flex mt-8 px-6 py-3 text-sm font-semibold`}
            >
              Hablar con un especialista
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
