import { ui } from "../i18n/ui";

type Lang = keyof typeof ui;

export type TreatmentCategory = "facial" | "sculpt" | "body" | "wellness";

export interface Treatment {
  name: string;
  category: TreatmentCategory;
  price: string;
  tagline: string;
  description: string;
  // Free-to-use (CC0) stock photos in public/images/treatments/, named after the treatment.
  image: string;
}

export const categories: TreatmentCategory[] = ["facial", "sculpt", "body", "wellness"];

// Source: "DERMA · Rituales de belleza y bienestar" menu. Names are brand names and
// are not translated; taglines are, in the order es / ca / en / de / fr.
type Tagline = Record<Lang, string>;
const tl = (es: string, ca: string, en: string, de: string, fr: string): Tagline => ({ es, ca, en, de, fr });

interface TreatmentData {
  name: string;
  category: TreatmentCategory;
  price: number;
  tagline: Tagline;
}

const data: TreatmentData[] = [
  // Rituales faciales
  { name: "Pure Skin", category: "facial", price: 60, tagline: tl("Purificación y equilibrio", "Purificació i equilibri", "Purification and balance", "Reinigung und Balance", "Purification et équilibre") },
  { name: "Sattva", category: "facial", price: 60, tagline: tl("Calma y armonía", "Calma i harmonia", "Calm and harmony", "Ruhe und Harmonie", "Calme et harmonie") },
  { name: "Aqua Essence", category: "facial", price: 60, tagline: tl("Hidratación profunda", "Hidratació profunda", "Deep hydration", "Intensive Feuchtigkeit", "Hydratation profonde") },
  { name: "Oxygen Glow", category: "facial", price: 60, tagline: tl("Vitalidad y luminosidad", "Vitalitat i lluminositat", "Vitality and radiance", "Vitalität und Leuchtkraft", "Vitalité et éclat") },
  { name: "Renew", category: "facial", price: 60, tagline: tl("Regeneración y renovación", "Regeneració i renovació", "Regeneration and renewal", "Regeneration und Erneuerung", "Régénération et renouveau") },
  { name: "Eye Revival", category: "facial", price: 99, tagline: tl("Cuidado intensivo de la mirada", "Cura intensiva de la mirada", "Intensive eye care", "Intensive Augenpflege", "Soin intensif du regard") },
  { name: "Vitality", category: "facial", price: 90, tagline: tl("Vitalidad y energía cutánea", "Vitalitat i energia cutània", "Skin vitality and energy", "Vitalität und Hautenergie", "Vitalité et énergie de la peau") },
  { name: "C Glow", category: "facial", price: 90, tagline: tl("Luminosidad antioxidante", "Lluminositat antioxidant", "Antioxidant radiance", "Antioxidative Leuchtkraft", "Éclat antioxydant") },
  { name: "Skin DNA", category: "facial", price: 120, tagline: tl("Renovación avanzada", "Renovació avançada", "Advanced renewal", "Fortschrittliche Erneuerung", "Renouveau avancé") },
  { name: "Renaissance", category: "facial", price: 110, tagline: tl("El renacer de tu piel", "El renéixer de la teva pell", "Your skin reborn", "Die Wiedergeburt Ihrer Haut", "La renaissance de votre peau") },
  { name: "Skin Lift", category: "facial", price: 110, tagline: tl("Tonificación y firmeza facial", "Tonificació i fermesa facial", "Facial toning and firmness", "Straffung und Festigkeit des Gesichts", "Tonification et fermeté du visage") },
  { name: "Dermal Renewal", category: "facial", price: 110, tagline: tl("Renovación cutánea avanzada", "Renovació cutània avançada", "Advanced skin renewal", "Fortschrittliche Hauterneuerung", "Renouveau cutané avancé") },
  { name: "Cellular Luxe", category: "facial", price: 135, tagline: tl("Regeneración y cuidado premium", "Regeneració i cura prèmium", "Regeneration and premium care", "Regeneration und Premium-Pflege", "Régénération et soin premium") },
  { name: "Exo Rebirth", category: "facial", price: 99, tagline: tl("Revitalización avanzada", "Revitalització avançada", "Advanced revitalisation", "Fortschrittliche Revitalisierung", "Revitalisation avancée") },
  { name: "Up Lift", category: "facial", price: 90, tagline: tl("Efecto tensor y firmeza", "Efecte tensor i fermesa", "Tightening effect and firmness", "Straffungseffekt und Festigkeit", "Effet tenseur et fermeté") },
  { name: "Smooth", category: "facial", price: 99, tagline: tl("Suavidad y expresión relajada", "Suavitat i expressió relaxada", "Smoothness and a relaxed expression", "Glätte und entspannter Ausdruck", "Douceur et expression détendue") },
  { name: "Caviar Prestige", category: "facial", price: 99, tagline: tl("Lujo, nutrición y vitalidad", "Luxe, nutrició i vitalitat", "Luxury, nourishment and vitality", "Luxus, Pflege und Vitalität", "Luxe, nutrition et vitalité") },
  { name: "White Radiance", category: "facial", price: 90, tagline: tl("Luminosidad y uniformidad", "Lluminositat i uniformitat", "Radiance and even tone", "Leuchtkraft und Ebenmäßigkeit", "Éclat et uniformité") },
  { name: "Lumilift", category: "facial", price: 110, tagline: tl("Firmeza y efecto lifting", "Fermesa i efecte lifting", "Firmness and lifting effect", "Festigkeit und Lifting-Effekt", "Fermeté et effet liftant") },
  { name: "Night Renewal", category: "facial", price: 99, tagline: tl("Renovación y textura", "Renovació i textura", "Renewal and texture", "Erneuerung und Textur", "Renouveau et texture") },

  // Facial sculpt & massage
  { name: "Ice Glow", category: "sculpt", price: 60, tagline: tl("Frescura y revitalización", "Frescor i revitalització", "Freshness and revitalisation", "Frische und Revitalisierung", "Fraîcheur et revitalisation") },
  { name: "Jade Flow", category: "sculpt", price: 60, tagline: tl("Equilibrio y armonía facial", "Equilibri i harmonia facial", "Facial balance and harmony", "Balance und Harmonie fürs Gesicht", "Équilibre et harmonie du visage") },
  { name: "Kobido Zen", category: "sculpt", price: 60, tagline: tl("El arte del lifting japonés", "L'art del lifting japonès", "The art of Japanese lifting", "Die Kunst des japanischen Liftings", "L'art du lifting japonais") },
  { name: "Jade Harmony", category: "sculpt", price: 60, tagline: tl("Armonía y bienestar facial", "Harmonia i benestar facial", "Facial harmony and well-being", "Harmonie und Wohlbefinden fürs Gesicht", "Harmonie et bien-être du visage") },
  { name: "Wood Sculpt Face", category: "sculpt", price: 60, tagline: tl("Escultura y tonificación facial", "Escultura i tonificació facial", "Facial sculpting and toning", "Gesichtsmodellierung und Straffung", "Sculpture et tonification du visage") },
  { name: "Face Fitness", category: "sculpt", price: 60, tagline: tl("Gimnasia y vitalidad facial", "Gimnàstica i vitalitat facial", "Facial workout and vitality", "Gesichtsgymnastik und Vitalität", "Gymnastique et vitalité du visage") },
  { name: "Shiatsu Balance", category: "sculpt", price: 60, tagline: tl("Equilibrio a través del tacto", "Equilibri a través del tacte", "Balance through touch", "Balance durch Berührung", "L'équilibre par le toucher") },

  // Body treatments
  { name: "Back Relief", category: "body", price: 35, tagline: tl("Alivio y relajación de espalda", "Alleujament i relaxació d'esquena", "Back relief and relaxation", "Entlastung und Entspannung für den Rücken", "Soulagement et détente du dos") },
  { name: "Leg Relax", category: "body", price: 35, tagline: tl("Descanso y ligereza", "Descans i lleugeresa", "Rest and lightness", "Erholung und Leichtigkeit", "Repos et légèreté") },
  { name: "Body Harmony", category: "body", price: 55, tagline: tl("Bienestar corporal integral", "Benestar corporal integral", "Whole-body well-being", "Ganzheitliches Wohlbefinden", "Bien-être corporel global") },
  { name: "Foot Bliss", category: "body", price: 35, tagline: tl("Descanso para tus pies", "Descans per als teus peus", "Rest for your feet", "Erholung für Ihre Füße", "Repos pour vos pieds") },
  { name: "Cellu Sculpt", category: "body", price: 51, tagline: tl("Tratamiento corporal remodelante", "Tractament corporal remodelador", "Body remodelling treatment", "Modellierende Körperbehandlung", "Soin corporel remodelant") },
  { name: "Sendero", category: "body", price: 60, tagline: tl("Un camino hacia el bienestar", "Un camí cap al benestar", "A path to well-being", "Ein Weg zum Wohlbefinden", "Un chemin vers le bien-être") },
  { name: "Lymph Flow", category: "body", price: 55, tagline: tl("Drenaje y ligereza", "Drenatge i lleugeresa", "Drainage and lightness", "Drainage und Leichtigkeit", "Drainage et légèreté") },
  { name: "Light Legs", category: "body", price: 38, tagline: tl("Piernas ligeras", "Cames lleugeres", "Light legs", "Leichte Beine", "Jambes légères") },
  { name: "Body Contour", category: "body", price: 65, tagline: tl("Remodelación y cuidado corporal", "Remodelació i cura corporal", "Body contouring and care", "Körpermodellierung und Pflege", "Remodelage et soin du corps") },
  { name: "Wood Sculpt", category: "body", price: 65, tagline: tl("Escultura corporal con madera", "Escultura corporal amb fusta", "Body sculpting with wood", "Körpermodellierung mit Holz", "Sculpture corporelle au bois") },
  { name: "Brazilian Sculpt", category: "body", price: 75, tagline: tl("Ritual de remodelación brasileña", "Ritual de remodelació brasilera", "Brazilian remodelling ritual", "Brasilianisches Modellierungsritual", "Rituel de remodelage brésilien") },

  // Rituales de bienestar
  { name: "Chakra Balance", category: "wellness", price: 85, tagline: tl("Equilibrio a través de las piedras", "Equilibri a través de les pedres", "Balance through stones", "Balance durch Steine", "L'équilibre par les pierres") },
  { name: "Candle Serenity", category: "wellness", price: 80, tagline: tl("Calidez, nutrición y serenidad", "Calidesa, nutrició i serenitat", "Warmth, nourishment and serenity", "Wärme, Pflege und Gelassenheit", "Chaleur, nutrition et sérénité") },
  { name: "Shea Indulgence", category: "wellness", price: 80, tagline: tl("Nutrición y suavidad envolvente", "Nutrició i suavitat envolupant", "Nourishment and enveloping softness", "Pflege und umhüllende Zartheit", "Nutrition et douceur enveloppante") },
  { name: "Kerala", category: "wellness", price: 80, tagline: tl("Equilibrio y serenidad ancestral", "Equilibri i serenitat ancestral", "Ancestral balance and serenity", "Uralte Balance und Gelassenheit", "Équilibre et sérénité ancestrale") },
  { name: "Weda", category: "wellness", price: 80, tagline: tl("El arte de la calma", "L'art de la calma", "The art of calm", "Die Kunst der Ruhe", "L'art du calme") },
  { name: "Chocolate Bliss", category: "wellness", price: 80, tagline: tl("Dulce bienestar y nutrición", "Dolç benestar i nutrició", "Sweet well-being and nourishment", "Süßes Wohlbefinden und Pflege", "Doux bien-être et nutrition") },
  { name: "Dead Sea Renewal", category: "wellness", price: 80, tagline: tl("Exfoliación y renovación corporal", "Exfoliació i renovació corporal", "Body exfoliation and renewal", "Körperpeeling und Erneuerung", "Exfoliation et renouveau du corps") },
];

// Descriptions from the menu. Only Spanish for now; other languages fall back to it.
const descriptions: Record<string, Partial<Record<Lang, string>>> = {
  "Pure Skin": { es: "Un ritual diseñado para purificar la piel, eliminar impurezas y equilibrar su aspecto, ayudando a recuperar la frescura, la suavidad y la luminosidad." },
  "Sattva": { es: "Un tratamiento especialmente pensado para pieles sensibles o alteradas. Aporta confort, calma y bienestar, ayudando a recuperar el equilibrio cutáneo." },
  "Aqua Essence": { es: "Un ritual que devuelve a la piel la hidratación, elasticidad y frescura que necesita. Una experiencia de confort que ayuda a lucir una piel más jugosa y luminosa." },
  "Oxygen Glow": { es: "Un tratamiento revitalizante que ayuda a despertar la piel, mejorar su aspecto y devolverle frescura, luminosidad y vitalidad." },
  "Renew": { es: "Una experiencia renovadora que favorece el cuidado de la piel, mejora su aspecto y aporta suavidad, frescura y luminosidad." },
  "Eye Revival": { es: "Un ritual dedicado al contorno de ojos que combina tratamiento y máscara LED para ayudar a revitalizar la mirada y aportar un aspecto más descansado." },
  "Vitality": { es: "Un tratamiento revitalizante que ayuda a despertar la piel, mejorar su aspecto y potenciar una sensación de frescura y vitalidad." },
  "C Glow": { es: "Un ritual con vitamina C que ayuda a iluminar, revitalizar y proteger la piel frente al estrés oxidativo, favoreciendo un aspecto más uniforme y radiante." },
  "Skin DNA": { es: "Una experiencia de cuidado avanzado orientada a favorecer la renovación cutánea y mejorar la apariencia, textura y luminosidad de la piel." },
  "Renaissance": { es: "Un ritual que acompaña a la piel en su proceso de renovación, aportando cuidado, luminosidad y una sensación de piel revitalizada." },
  "Skin Lift": { es: "Un tratamiento con electroestimulación facial enfocado en tonificar la musculatura y favorecer una apariencia más firme y definida." },
  "Dermal Renewal": { es: "Un tratamiento de microneedling orientado a mejorar la apariencia y textura de la piel, favoreciendo su renovación y luminosidad." },
  "Cellular Luxe": { es: "Una experiencia avanzada que combina PDRN y VELO NAD+ para acompañar la renovación cutánea y mejorar el aspecto de la piel." },
  "Exo Rebirth": { es: "Un ritual de cuidado avanzado enfocado en revitalizar la piel y mejorar su apariencia, textura y luminosidad." },
  "Up Lift": { es: "Un tratamiento enfocado en mejorar el aspecto de la firmeza facial, aportando una sensación de tonicidad y un rostro más revitalizado." },
  "Smooth": { es: "Un tratamiento cosmético orientado a suavizar el aspecto de las líneas de expresión y aportar un aspecto más descansado y luminoso." },
  "Caviar Prestige": { es: "Una experiencia premium de cuidado facial que nutre, revitaliza y aporta confort, suavidad y luminosidad a la piel." },
  "White Radiance": { es: "Un ritual que ayuda a mejorar el aspecto del tono de la piel, aportando luminosidad y favoreciendo una apariencia más uniforme." },
  "Lumilift": { es: "Un tratamiento enfocado en mejorar la firmeza, revitalizar y redefinir el aspecto del rostro, aportando luminosidad y una apariencia más rejuvenecida." },
  "Night Renewal": { es: "Un ritual con retinol orientado a favorecer la renovación cutánea y mejorar el aspecto de la textura, luminosidad y calidad de la piel." },
  "Ice Glow": { es: "Una experiencia con herramientas criogénicas que aporta frescura, ayuda a descongestionar y despierta la luminosidad del rostro." },
  "Jade Flow": { es: "Un masaje con Gua Sha que combina movimientos delicados y conscientes para favorecer la relajación, la sensación de drenaje y el bienestar facial." },
  "Kobido Zen": { es: "Un masaje facial japonés que combina movimientos rítmicos, estimulantes y relajantes, aportando bienestar y ayudando a revitalizar el aspecto del rostro." },
  "Jade Harmony": { es: "Un ritual con piedra de jade que invita a la relajación, al cuidado consciente y a disfrutar de una sensación de calma y frescura." },
  "Wood Sculpt Face": { es: "Un masaje facial con herramientas de madera que combina movimientos estimulantes y relajantes para trabajar la sensación de tonicidad y bienestar." },
  "Face Fitness": { es: "Un masaje dinámico que trabaja la musculatura facial mediante movimientos específicos, ayudando a revitalizar el rostro y aportando una sensación de tonicidad." },
  "Shiatsu Balance": { es: "Una técnica inspirada en el Shiatsu que mediante presiones y movimientos conscientes favorece la relajación facial y la sensación de equilibrio y bienestar." },
  "Back Relief": { es: "Un masaje enfocado en la espalda que ayuda a liberar tensiones musculares, aportar relajación y recuperar una agradable sensación de bienestar." },
  "Leg Relax": { es: "Un masaje para piernas que favorece la relajación, ayuda a aliviar la sensación de cansancio y aporta bienestar y ligereza." },
  "Body Harmony": { es: "Un masaje corporal completo que combina maniobras relajantes para liberar tensiones, desconectar y disfrutar de un momento de bienestar." },
  "Foot Bliss": { es: "Un ritual dedicado a los pies que combina masaje y relajación, ayudando a liberar tensiones y recuperar la sensación de descanso." },
  "Cellu Sculpt": { es: "Un tratamiento enfocado en mejorar el aspecto de la piel, trabajar la textura y favorecer una apariencia más uniforme y firme." },
  "Sendero": { es: "Un ritual corporal que combina diferentes técnicas y sensaciones para acompañarte en un viaje de relajación, conexión y cuidado corporal." },
  "Lymph Flow": { es: "Un masaje de drenaje linfático manual que mediante maniobras suaves y rítmicas favorece el bienestar y ayuda a aliviar la sensación de pesadez." },
  "Light Legs": { es: "Una experiencia de presoterapia que ayuda a aliviar la sensación de pesadez, favoreciendo el confort y la sensación de ligereza en las piernas." },
  "Body Contour": { es: "Un tratamiento con Rollsystem orientado a trabajar el aspecto de la piel y los tejidos, favoreciendo una sensación de bienestar y cuidado corporal." },
  "Wood Sculpt": { es: "Un tratamiento de maderoterapia que combina herramientas y maniobras específicas para trabajar el aspecto de la piel y favorecer la sensación de tonificación corporal." },
  "Brazilian Sculpt": { es: "Un tratamiento corporal inspirado en técnicas brasileñas que combina maniobras específicas para trabajar el aspecto de la silueta y la piel." },
  "Chakra Balance": { es: "Un ritual con piedras calientes que combina el calor profundo con movimientos suaves para ayudar a relajar la musculatura, aliviar tensiones y disfrutar de una experiencia de calma, equilibrio y desconexión." },
  "Candle Serenity": { es: "Un ritual envolvente con vela de masaje que nutre, hidrata y revitaliza la piel. Su textura cálida y su aroma delicado transforman el masaje en una experiencia sensorial que invita a desconectar y alcanzar la calma." },
  "Shea Indulgence": { es: "Un ritual profundamente nutritivo con manteca de karité que hidrata intensamente, mejora la sensación de elasticidad y aporta suavidad y luminosidad. Un masaje que libera tensiones y envuelve el cuerpo en una agradable sensación de bienestar." },
  "Kerala": { es: "Un ritual inspirado en la tradición ayurvédica que combina técnicas de bienestar para favorecer la relajación profunda, liberar tensiones y disfrutar de una experiencia de conexión y serenidad." },
  "Weda": { es: "Un ritual con pindas que combina el calor, los aromas y las maniobras de masaje para crear una experiencia envolvente de relajación, bienestar y conexión con el cuerpo." },
  "Chocolate Bliss": { es: "Una experiencia sensorial con cacao que nutre la piel y te invita a disfrutar de un momento de placer, relajación y bienestar. Un ritual que transforma el cuidado corporal en una dulce desconexión." },
  "Dead Sea Renewal": { es: "Un ritual con sales del Mar Muerto que exfolia, revitaliza y ayuda a renovar la piel, aportando suavidad y una sensación de frescura y bienestar corporal." },
};


const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function getTreatments(lang: Lang): Treatment[] {
  return data.map(({ name, category, price, tagline }) => ({
    name,
    category,
    price: `${price} €`,
    tagline: tagline[lang],
    description: descriptions[name]?.[lang] ?? descriptions[name]?.es ?? "",
    image: `/images/treatments/${slugify(name)}.webp`,
  }));
}

export function getTreatment(lang: Lang, name: string): Treatment {
  const treatment = getTreatments(lang).find((t) => t.name === name);
  if (!treatment) throw new Error(`Unknown treatment: ${name}`);
  return treatment;
}
