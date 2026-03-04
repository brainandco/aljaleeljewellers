// White-background jewelry imagery only (Pexels – jewelry on white)
const P = "https://images.pexels.com/photos";
const q = (id: number, w = 800) =>
  `${P}/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&q=85`;

// Local necklace images from public/images/Necklace/ (1–14)
const NECKLACE_BASE = "/images/Neckles";
export const NECKLACE_IMAGES: string[] = Array.from({ length: 14 }, (_, i) => `${NECKLACE_BASE}/${i + 1}.jpg`);

/** Necklace image by index (0–13). Uses public/images/Necklace/1.jpg … 14.jpg */
export function necklaceImage(index: number): string {
  return NECKLACE_IMAGES[index % NECKLACE_IMAGES.length];
}

export const GOLD_IMAGES = {
  hero: q(10475793, 1400),
  heroSlider: [
    q(10475793, 1400),
    q(5370639, 1400),
    q(5370642, 1400),
    q(3641059, 1400),
    q(3641056, 1400),
  ],
  bangles: q(750148),
  rings: q(2849743),
  earrings: q(4735888),
  necklaces: NECKLACE_IMAGES[0],
  jewelry1: q(10475793),
  jewelry2: q(5370639),
  jewelry3: q(5370642),
  jewelry4: q(3641059),
  jewelry5: q(3641056),
  craftsmanship: q(8100405),
  bridal: q(10475793),
  gallery: [
    q(10475793, 600),
    q(5370639, 600),
    q(5370642, 600),
    q(3641059, 600),
    q(3641056, 600),
    q(750148, 600),
  ],
} as const;

// Shared white-background image IDs for product images (used in products.ts)
export const WHITE_BG_PEXELS_IDS = [
  10475793, 5370639, 5370642, 3641059, 3641056, 750148, 2849743, 4735888, 3266700, 8100405, 277319, 2849742,
] as const;

/** White-background product image by index (0–11). */
export function productImage(index: number, w = 800): string {
  const i = index % WHITE_BG_PEXELS_IDS.length;
  return q(WHITE_BG_PEXELS_IDS[i], w);
}
