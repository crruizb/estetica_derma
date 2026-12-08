// Excerpts from real Google reviews (shortened, not reworded).
// Reviews are shown in their original language on every locale.
export interface Review {
  detail: string;
  text: string;
  rating: number;
}

export const reviews: Review[] = [
  {
    detail: "Google",
    text: "Es mi centro de estética de confianza desde hace más de 20 años. El trato es inmejorable. El centro está limpísimo.",
    rating: 5,
  },
  {
    detail: "Google",
    text: "Las trabajadoras son un amor y muy respetuosas, además hacen tratamientos corporales y faciales súper bien.",
    rating: 5,
  },
  {
    detail: "Google",
    text: "Si algún tratamiento no te conviene, te lo dicen. De los centros más honestos en los que he estado.",
    rating: 5,
  },
  {
    detail: "Google",
    text: "Todas las chicas son encantadoras y tienen un trato de 10. ¡Gracias por todo, chicas!",
    rating: 5,
  },
];
