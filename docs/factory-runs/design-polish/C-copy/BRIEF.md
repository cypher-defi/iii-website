# Brief: C, Copy   (design-polish, 2026-12-26)

Light path. Copy changes on the homepage, plus the minimal markup each one needs. No new
dependencies. **All 17 partners and logos stay.** Simple-stick rules apply:
- never invent facts, figures or benefits;
- keep the company's voice;
- use *usted* throughout.

**The one thing the page must say:** we bring leading international manufacturers to the
industries we serve.

**Revised 2026-12-26 (operator):** the company serves Chilean industry and other countries, so
the copy stays geographically generic. No "Chile" or "chilena" in positioning lines, and no
specific countries named.

Every row below shows the current copy and the proposed copy. The builder uses the "Proposed"
column word for word.

## Acceptance criteria

**AC-001: Hero says what the company does** (MUST)

| | Current | Proposed |
|---|---|---|
| H1 | SOLUCIONES / INDUSTRIALES / INTEGRALES | Los mejores fabricantes del mundo, para su industria. |
| Sub | Materiales industriales para altas temperaturas, compraventa y soluciones de ingeniería de clase mundial. | Representamos a 17 empresas internacionales de refractarios, equipos e ingeniería para acero, cobre, cemento y cal. Más de 25 años. |
| CTA | *(none)* | Hablar con un especialista → `#contacto` |

- The H1 is set in sentence case, not all caps. Its size steps down from today's
  `text-5xl md:text-7xl lg:text-8xl` so the sentence fits on 2–3 lines at 1440px and stays
  readable at 390px.
- The CTA is a solid **white** button with red `#DA2428` text, reusing the `rounded-full` and
  press feedback of `primaryButtonClass`. Red-on-red would disappear on the hero.
- This copy was approved by the operator on 2026-12-25.

**AC-002: Industries say what each industry gets** (MUST)

| Block | Field | Current | Proposed |
|---|---|---|---|
| Cal | tag | Ingeniería y Diseño | Ingeniería y diseño |
| Cal | description | A través de nuestras empresas representadas ofrecemos servicios de ingeniería, diseño y consultoría para plantas de cal, asegurando que cada solución se adapte perfectamente a los requisitos de nuestros clientes. | A través de las empresas que representamos, ofrecemos ingeniería, diseño y consultoría para plantas de cal, adaptados a los requisitos de cada cliente. |
| Cal | features | Consultoría especializada · Adaptación de requisitos · Experiencia comprobada | *(removed: they repeat the description)* |
| Cobre | tag | Procesos Hidrometalúrgicos | Fusión, conversión e hidrometalurgia |
| Cobre | description | Soluciones de alto nivel para todos los procesos asociados a la producción de cobre, abarcando etapas de fusión, conversión y procesos hidrometalúrgicos. Garantizamos eficiencia y confiabilidad. | Soluciones para cada etapa de la producción de cobre: fusión, conversión y procesos hidrometalúrgicos. |
| Cobre | stat cards | Fusión / Optimización de etapas · Conversión / Resultados óptimos | *(removed: not statistics)* |
| Cemento | tag | Materiales Antiabrasivos | Equipos, refractarios y monitoreo |
| Cemento | description | *(one 60-word run-on list)* | Una amplia gama de equipos, materiales e ingeniería para plantas de cemento: |
| Cemento | features | *(none)* | Quemadores de alta eficiencia · Refractarios para los equipos · Transporte, almacenamiento y manejo de materiales · Componentes y piezas de fundición de acero · Dosificación, alimentación y muestreo de materiales · Cadenas industriales de acero · Medición y monitoreo térmico · Protección contra el desgaste · Mantenimiento predictivo y monitoreo industrial |
| Acero | tag | Infraestructura | Refractarios y electrodos |
| Acero | description | Productos esenciales como refractarios para hornos, cucharas, electrodos de grafito y placas exotérmicas. Aseguramos la continuidad y calidad en la obtención de este metal fundamental para el desarrollo. | Refractarios para hornos y cucharas, electrodos de grafito y placas exotérmicas para la producción de acero. |

- Every cement item comes from the current paragraph. Nothing is added or dropped, except "etc."
  and "ingeniería", which moves into the description.
- With the copper stat cards gone, the `stats` prop and its markup become unused and are removed
  (no dead code). The features list keeps its current style; its text colour must still meet
  4.5:1 on #0E0E0E.

**AC-003: Services describe the service** (MUST)

| Card | Current | Proposed |
|---|---|---|
| Cucharas de Cobre | Servicios personalizados que se adaptan a las necesidades específicas para optimizar el proceso industrial. | Cucharas para el manejo de cobre fundido, adaptadas a las necesidades de cada proceso. |
| Horno de Clinker | Materiales refractarios diseñados para resistir altas temperaturas y condiciones extremas en industrias. | Materiales refractarios para hornos de clínker, diseñados para altas temperaturas y condiciones extremas. |
| Asesoría Técnica | Equipo de expertos disponible para proveer consejo y soporte técnico en la selección de materiales. | Especialistas que lo asesoran en la selección de materiales y le dan soporte técnico. |

- Card titles stay unchanged, because the contact pre-fill uses them verbatim.
- "Clinker" becomes "clínker" only in the description, which is the RAE spelling.

**AC-004: About, without empty superlatives** (MUST)

| Element | Current | Proposed |
|---|---|---|
| H2 | Liderazgo basado en la excelencia. | Fabricantes líderes, cerca de su operación. |
| Paragraph 1 | Somos una empresa que representa a un conjunto destacado de compañías de reconocido prestigio en sus respectivos rubros, abarcando sectores estratégicos como el acero, cobre, cemento, cal, y la industria petroquímica. | Representamos a compañías de reconocido prestigio en acero, cobre, cemento, cal e industria petroquímica. |
| Paragraph 2 | A lo largo de más de 25 años de presencia en el mercado nacional e internacional, hemos consolidado una posición de liderazgo basada en la excelencia, la confiabilidad y el compromiso con nuestros clientes. | En más de 25 años en el mercado nacional e internacional, hemos construido relaciones basadas en la confiabilidad y el compromiso con nuestros clientes. |
| Attribute 1 | Integración Tecnológica: Capacidad de integrar tecnologías, servicios y productos de alta calidad representando a empresas líderes globales. | Integración tecnológica: Integramos tecnologías, servicios y productos de las empresas que representamos. |
| Attribute 2 | Puente Global: Objetivo de seguir siendo un puente confiable entre la industria local y las mejores soluciones internacionales. | Puente global: Un puente confiable entre la industria local y las mejores soluciones internacionales. |

The founder quote stays unchanged and unsigned, per the operator's decision of 2026-12-25.

**AC-005: "25 años" appears twice, not five times** (MUST)
It stays in the hero sub (AC-001) and in About paragraph 2 (AC-004). It is removed from three
places:
- the partners bottom line "Más de 25 años construyendo relaciones comerciales duraderas"
  (the whole line and its divider go);
- the seminar stat "25+ Años de Liderazgo Sectorial", which is about the company, not the event.
  The seminar keeps 2 stats: 17 and 2;
- the footer blurb (see AC-006).

**AC-006: Partners, contact, footer and metadata** (MUST)

| Element | Current | Proposed |
|---|---|---|
| Partners H2 | Representaciones de Clase Mundial | Empresas que representamos |
| Partners intro | Conectamos la industria local con las mejores soluciones internacionales a través de alianzas estratégicas con líderes globales. | 17 fabricantes internacionales de refractarios, equipos e ingeniería. |
| Contact H2 | Contáctanos | Contáctenos |
| Contact intro | Los invitamos a ponerse en contacto para conocer nuestras soluciones, recibir asesoría especializada o explorar nuevas oportunidades de colaboración. | Escríbanos para conocer nuestras soluciones, pedir asesoría técnica o solicitar el catálogo. |
| Footer blurb | Inversiones Industriales Ibarra. / Compromiso con la excelencia industrial y el desarrollo tecnológico desde hace más de 25 años. | Inversiones Industriales Ibarra. / Representantes de fabricantes industriales internacionales. |
| `<meta>` description and Open Graph (layout.tsx) | Materiales industriales para altas temperaturas, compraventa y soluciones de ingeniería de clase mundial. | Representamos a 17 empresas internacionales de refractarios, equipos e ingeniería para acero, cobre, cemento y cal. |

The page `<title>` stays unchanged.

**AC-007: Smoke suite follows the copy** (MUST)
`npm run test:e2e` passes 100%.
- Existing tests are updated only where C changes what they locate: the partners region name
  "Empresas que representamos", and the seminar stat labels, now 2. Each stays as strict as
  before; the stats test checks the 2 remaining labels.
- At most 1 new test: the hero CTA "Hablar con un especialista" links to `#contacto` and brings
  the contact form into view. It must be able to fail.

## Existing behaviour relied on
- The hero H1 is split over 3 lines: src/components/Hero.tsx:24
- The hero subtitle: src/components/Hero.tsx:33
- The About H2: src/components/AboutSection.tsx:14
- The About paragraphs: src/components/AboutSection.tsx:22
- The About attributes: src/components/AboutSection.tsx:61
- The services descriptions: src/components/ServicesSection.tsx:53
- Service titles feed the contact pre-fill: src/components/contactPrefill.ts:18
- The industry tag, description, features and stats data: src/components/IndustriesSection.tsx:117
- The copper stat cards: src/components/IndustriesSection.tsx:140
- The features list markup: src/components/IndustriesSection.tsx:49
- The partners H2 and intro: src/components/RepresentationBanner.tsx:148
- The partners "25 años" line: src/components/RepresentationBanner.tsx:171
- The seminar stats array: src/components/SeminarySection.tsx:19
- The contact H2 and intro: src/components/ContactSection.tsx:62
- The footer blurb: src/components/Footer.tsx:16
- Metadata description: src/app/layout.tsx:13
- The shared primary button class: src/components/buttonStyles.ts:3

## Inputs
Not required.

## Out of scope
- Section headings other than those listed ("Soluciones Especializadas", "Seminario
  Internacional", "Cerca de Nuestros Partners" and the industry titles stay).
- The founder quote, the cookie banner text, the legal pages, and the `/encuesta` and `/rsvp`
  pages.
- The header "Contacto" over the red hero.
- Any partner change.

## Your call (operator): DECIDED 2026-12-26. The Cucharas text is as written. The About H2 was revised for generic geography to "Fabricantes líderes, cerca de su operación." (the original options below were Chile-specific and are superseded).
1. **Cucharas de Cobre:** the proposed text says the ladles are for "manejo de cobre fundido".
   That's what a copper ladle is, but confirm it matches what the company actually supplies.
2. **About H2:** "Fabricantes líderes, cerca de la industria chilena." Alternatively: "Más de 25
   años conectando a Chile con fabricantes líderes." (That would make "25 años" appear 3 times.)

## Verification
- `npm run lint`, `npx tsc --noEmit` and `npm run test:e2e` pass.
- A `grep` confirms none of the "Current" strings remain.
- Screenshots go up on the same before/after review page as B.
- Then the diff review and `contract-reviewer` (max 2 rounds).
