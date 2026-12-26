// Shared solid button shape and press feedback; the variants only set colours.
// Tailwind v4's hover: variant is already wrapped in @media (hover: hover).
const solidButtonBase =
  "rounded-full transition-[scale,background-color] duration-160 ease-(--ease-out-strong) active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:active:scale-100";

// Primary action on light and dark surfaces (contact form submit, header "Contacto" once scrolled).
export const primaryButtonClass = `${solidButtonBase} bg-[#DA2428] text-white hover:bg-[#B91D21] focus-visible:outline-[#DA2428]`;

// Primary action on the red hero, where the red button would disappear.
export const inverseButtonClass = `${solidButtonBase} bg-white text-[#DA2428] hover:bg-[#EDEDED] focus-visible:outline-white`;
