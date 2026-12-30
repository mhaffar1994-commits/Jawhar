export type EditorialImage = { src: string; alt: string; position?: string };
export type EditorialChapter = { title: "The Land" | "The Craft" | "The Moment"; heading: string; copy: string; image: EditorialImage };
export type Moment = {
  slug: string;
  name: string;
  botanical: string;
  notes: string;
  description: string;
  image: string;
  imageAlt: string;
  hero: EditorialImage;
  chapters: readonly EditorialChapter[];
  volume: string | null;
  price: string | null;
};

const image = (file: string, alt: string, position = "50% 50%"): EditorialImage => ({ src: "/assets/images/" + file, alt, position });
const rose = image("shop-rose.webp", "Close-up of hands holding a rose in warm sunlight", "54% 50%");
const citrus = image("foundation-blossom.webp", "White citrus blossom among green leaves");
const lavender = image("shop-lavender.webp", "A hand brushing through purple lavender stems in sunlight", "54% 50%");
const craft = image("shop-craft.webp", "Illustrative traditional perfumery workbench with a glass pipette and botanical materials");

export const moments = [
  {
    slug: "phoenix-rose",
    name: "Phoenix Rose",
    botanical: "Rose",
    notes: "A floral moment",
    description: "A moment devoted to the rose — an invitation to linger with the richness and delicacy of its bloom.",
    image: "phoenix-rose-lifestyle.webp",
    imageAlt: "Illustrative Phoenix Rose roll-on applied to the wrist, framed by rose petals",
    hero: rose,
    chapters: [
      { title: "The Land", heading: "Where the rose unfolds", copy: "The landscape, light and changing seasons form the setting for a rose in bloom. Phoenix Rose begins with that relationship between plant and place. The precise growing region, cultivation site and soil conditions will be confirmed with the final sourcing story.", image: image("foundation-people-harvest.webp", "Illustrative rose gathering in a garden", "50% 45%") },
      { title: "The Craft", heading: "The fragrance of a flower", copy: "From gathering the blossom to capturing its aromatic material, the concept celebrates the care behind natural perfumery. The actual harvesting and extraction methods will be documented once the product is finalised.", image: craft },
      { title: "The Moment", heading: "A moment with the rose", copy: "Imagine the softness of petals, the warmth of sunlight and the quiet intimacy of a flower held close. Phoenix Rose is conceived as a personal botanical oil fragrance, a small moment in the life of the rose.", image: image("foundation-people-rose-graded.webp", "A rose held close by hand", "50% 65%") },
    ],
    volume: null,
    price: null,
  },
  {
    slug: "neroli-madonna",
    name: "Neroli Madonna",
    botanical: "Citrus blossom",
    notes: "A luminous blossom moment",
    description: "A moment devoted to citrus blossom — a gentle encounter with the brightness and freshness of a flowering tree.",
    image: "neroli-madonna-lifestyle.webp",
    imageAlt: "Illustrative Neroli Madonna roll-on in a sunlit linen bag beside citrus blossoms",
    hero: citrus,
    chapters: [
      { title: "The Land", heading: "Among the flowering trees", copy: "The image of a citrus orchard evokes the connection between the Mediterranean landscape and fragrant blossoms. The exact origin, growing conditions and cultivation site of the botanical material for Neroli Madonna remain to be confirmed.", image: image("foundation-orchard-soft.webp", "Illustrative citrus orchard and harvesting ladder", "50% 52%") },
      { title: "The Craft", heading: "Capturing the blossom", copy: "Neroli Madonna is conceived around the delicate aroma of citrus blossom. The people, harvest and extraction process behind its botanical material will be introduced here when verified details are available.", image: craft },
      { title: "The Moment", heading: "A moment of light", copy: "Imagine a white blossom in the warmth of morning, a fleeting impression of green leaves and fragrant air. The Moment is an invitation to carry that botanical experience into everyday life.", image: citrus },
    ],
    volume: null,
    price: null,
  },
  {
    slug: "lady-lavender",
    name: "Lady Lavender",
    botanical: "Lavender",
    notes: "An aromatic floral moment",
    description: "A moment devoted to lavender — an impression of fragrant stems, soft purple flowers and open air.",
    image: "lady-lavender-lifestyle.webp",
    imageAlt: "Illustrative Lady Lavender roll-on standing beside lavender stems in soft purple light",
    hero: lavender,
    chapters: [
      { title: "The Land", heading: "Through the lavender", copy: "Lavender offers a way to encounter the landscape through its aromatic flowers and stems. Our final account of the botanical’s origin, soil, climate and growing conditions will be added once sourcing has been confirmed.", image: lavender },
      { title: "The Craft", heading: "From stem to essence", copy: "The concept honours the journey from a living plant to a fragrant material. Specific cultivation, harvesting and extraction methods for Lady Lavender are not yet confirmed and will form the basis of its finished story.", image: craft },
      { title: "The Moment", heading: "A moment in the open air", copy: "Imagine fingertips moving through fragrant stems, the colour of lavender against a warm sky and a quiet encounter with the plant itself. Lady Lavender is intended as a personal expression of that moment.", image: lavender },
    ],
    volume: null,
    price: null,
  },
] as const satisfies readonly Moment[];

export function getMoment(slug: string): Moment | undefined {
  return moments.find((moment) => moment.slug === slug);
}
export function momentHref(slug: string) { return "/shop/" + slug; }
export function volumeLabel(moment: Moment) { return moment.volume ?? "Volume to be confirmed"; }
export function priceLabel(moment: Moment) { return moment.price ?? "Price to be confirmed"; }
