"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import AnimateOnScroll from "./AnimateOnScroll";

interface IndustryBlockProps {
  id: string;
  tag: string;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  reversed?: boolean;
  features?: string[];
  isLast?: boolean;
}

function IndustryBlock({
  id,
  tag,
  title,
  description,
  imageSrc,
  imageAlt,
  reversed = false,
  features,
  isLast = false,
}: IndustryBlockProps) {
  const contentSection = (
    <AnimateOnScroll
      animation="fade-in-up"
      className={`p-12 md:p-24 flex flex-col justify-center ${reversed ? "order-1 lg:order-2" : ""}`}
    >
      <span className="text-brand-red-on-dark font-semibold tracking-widest uppercase text-xs mb-4">
        {tag}
      </span>
      <h3 className="text-3xl md:text-5xl font-semibold tracking-tight mb-6">
        {title}
      </h3>
      <p
        className={`text-white/60 text-lg leading-relaxed ${features ? "mb-8" : ""}`}
      >
        {description}
      </p>

      {features && (
        <ul className="space-y-3 text-[#EDEDED] font-medium text-sm">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-3">
              <Check className="text-[#DA2428] w-4 h-4 shrink-0 mt-0.5" strokeWidth={1.5} />
              {feature}
            </li>
          ))}
        </ul>
      )}
    </AnimateOnScroll>
  );

  const imageSection = (
    <AnimateOnScroll
      animation="fade-in"
      delay={100}
      className={`h-96 lg:h-auto bg-[#1a1a1a] relative overflow-hidden ${reversed ? "order-2 lg:order-1" : ""}`}
    >
      <Image
        src={imageSrc}
        alt={imageAlt}
        fill
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="object-cover opacity-60"
      />
    </AnimateOnScroll>
  );

  return (
    <div
      id={id}
      className={`grid grid-cols-1 lg:grid-cols-2 ${!isLast ? "border-b border-[#333]" : ""}`}
    >
      {reversed ? (
        <>
          {imageSection}
          {contentSection}
        </>
      ) : (
        <>
          {contentSection}
          {imageSection}
        </>
      )}
    </div>
  );
}

const industries = [
  {
    id: "industria-cal",
    tag: "Ingeniería y diseño",
    title: "Industria de Cal",
    description:
      "A través de las empresas que representamos, ofrecemos ingeniería, diseño y consultoría para plantas de cal, adaptados a los requisitos de cada cliente.",
    imageSrc: "/assets/industria_cal.webp",
    imageAlt:
      "Planta de cal con torres de hornos verticales revestidas en chapa metálica, silos y cintas transportadoras junto a una cantera a cielo abierto al atardecer",
  },
  {
    id: "industria-cobre",
    tag: "Fusión, conversión e hidrometalurgia",
    title: "Industria del Cobre",
    description:
      "Soluciones para cada etapa de la producción de cobre: fusión, conversión y procesos hidrometalúrgicos.",
    imageSrc: "/assets/industria_cobre.webp",
    imageAlt:
      "Convertidor de cobre en una fundición vertiendo metal fundido incandescente en una olla, con chispas y estructuras de acero alrededor",
    reversed: true,
  },
  {
    id: "industria-cemento",
    tag: "Equipos, refractarios y monitoreo",
    title: "Industria del Cemento",
    description:
      "Una amplia gama de equipos, materiales e ingeniería para plantas de cemento:",
    imageSrc: "/assets/industria_cemento.webp",
    imageAlt:
      "Horno rotatorio de una planta de cemento sobre pilares de hormigón junto a la torre de precalentamiento de estructura verde",
    features: [
      "Quemadores de alta eficiencia",
      "Refractarios para los equipos",
      "Transporte, almacenamiento y manejo de materiales",
      "Componentes y piezas de fundición de acero",
      "Dosificación, alimentación y muestreo de materiales",
      "Cadenas industriales de acero",
      "Medición y monitoreo térmico",
      "Protección contra el desgaste",
      "Mantenimiento predictivo y monitoreo industrial",
    ],
  },
  {
    id: "industria-acero",
    tag: "Refractarios y electrodos",
    title: "Industria del Acero",
    description:
      "Refractarios para hornos y cucharas, electrodos de grafito y placas exotérmicas para la producción de acero.",
    imageSrc: "/assets/industria_acero.webp",
    imageAlt:
      "Horno eléctrico de una acería con electrodos de grafito y acero fundido incandescente lanzando chispas dentro de la nave industrial",
    reversed: true,
    isLast: true,
  },
];

export default function IndustriesSection() {
  return (
    <section
      id="industrias"
      aria-labelledby="industrias-heading"
      className="bg-[#0E0E0E] text-white"
    >
      <h2 id="industrias-heading" className="sr-only">
        Industrias
      </h2>
      {industries.map((industry, index) => (
        <IndustryBlock key={index} {...industry} />
      ))}
    </section>
  );
}
