// One pre-fill channel from any section to the contact form (ContactSection),
// which are siblings on the page. Callers keep href="#contacto" for the scroll.

export const DEFAULT_SUBJECT = "Nuevo mensaje desde iii.cl";

export interface ContactPrefill {
  message: string;
  subject: string;
}

const EVENT_NAME = "iii:contact-prefill";

export const catalogPrefill: ContactPrefill = {
  message: "Me gustaría recibir el catálogo cuando esté disponible.",
  subject: "Solicitud de catálogo desde iii.cl",
};

export function servicePrefill(title: string): ContactPrefill {
  return {
    message: `Me gustaría recibir más información sobre ${title}.`,
    subject: `Consulta: ${title} desde iii.cl`,
  };
}

export function requestContactPrefill(prefill: ContactPrefill) {
  window.dispatchEvent(new CustomEvent<ContactPrefill>(EVENT_NAME, { detail: prefill }));
}

export function onContactPrefill(handler: (prefill: ContactPrefill) => void) {
  const listener = (event: Event) => handler((event as CustomEvent<ContactPrefill>).detail);
  window.addEventListener(EVENT_NAME, listener);
  return () => window.removeEventListener(EVENT_NAME, listener);
}
