import type { AudioSource } from 'expo-audio';
import type { ImageSourcePropType } from 'react-native';

export type StoryGenre = 'romance' | 'family' | 'kitchen' | 'office';

export type StoryManifestEntry = {
  slug: string;
  order: number;
  minutes: number;
  rating: number;
  reviews: number;
  cover: ImageSourcePropType;
  cardCover: ImageSourcePropType;
  genre: StoryGenre;
  mature: boolean;
  images: ImageSourcePropType[];
  audio?: {
    language: 'hi' | 'en' | 'hinglish';
    source: AudioSource;
  };
};

const ASSETS_BASE = 'https://nritraders.com/app/story_app_5';

const storyAsset = (slug: string) => ({
  cover: { uri: `${ASSETS_BASE}/${slug}/card-cover.jpg`, width: 1200, height: 675 },
  cardCover: { uri: `${ASSETS_BASE}/${slug}/card-cover.jpg`, width: 1200, height: 675 },
  images: [
    { uri: `${ASSETS_BASE}/${slug}/img-1.jpg`, width: 900, height: 1600 },
    { uri: `${ASSETS_BASE}/${slug}/img-2.jpg`, width: 900, height: 1600 },
    { uri: `${ASSETS_BASE}/${slug}/img-3.jpg`, width: 900, height: 1600 },
  ],
  audio: {
    language: 'hi' as const,
    source: { uri: `${ASSETS_BASE}/${slug}/audio-hi.m4a` },
  },
});

export const manifest: StoryManifestEntry[] = [
  { slug: 'aaj-seedhe-girlfriend-ke-ghar-aa-gaya', order: 1, minutes: 3, rating: 4.8, reviews: 312, genre: 'romance', mature: true, ...storyAsset('aaj-seedhe-girlfriend-ke-ghar-aa-gaya') },
  { slug: 'aaj-to-aakhir-maan-hi-gayi', order: 2, minutes: 3, rating: 4.7, reviews: 248, genre: 'romance', mature: true, ...storyAsset('aaj-to-aakhir-maan-hi-gayi') },
  { slug: 'aakhir-bhabhi-ki-behan-ko-mana-hi-liya', order: 3, minutes: 3, rating: 4.9, reviews: 410, genre: 'family', mature: true, ...storyAsset('aakhir-bhabhi-ki-behan-ko-mana-hi-liya') },
  { slug: 'aakhir-bhabhi-ko-mana-hi-liya', order: 4, minutes: 2, rating: 4.6, reviews: 189, genre: 'family', mature: true, ...storyAsset('aakhir-bhabhi-ko-mana-hi-liya') },
  { slug: 'aakhirkar-aaj-bhabhi-ko-mana-hi-liya', order: 5, minutes: 3, rating: 4.8, reviews: 276, genre: 'family', mature: true, ...storyAsset('aakhirkar-aaj-bhabhi-ko-mana-hi-liya') },
  { slug: 'aakhirkar-bhabhi-maan-gayin', order: 6, minutes: 3, rating: 4.7, reviews: 230, genre: 'family', mature: true, ...storyAsset('aakhirkar-bhabhi-maan-gayin') },
  { slug: 'aakhirkar-bhabhi-maan-gayin-2', order: 7, minutes: 3, rating: 4.8, reviews: 195, genre: 'family', mature: true, ...storyAsset('aakhirkar-bhabhi-maan-gayin-2') },
  { slug: 'aakhirkar-chachi-ko-mana-liya', order: 8, minutes: 3, rating: 4.6, reviews: 164, genre: 'family', mature: true, ...storyAsset('aakhirkar-chachi-ko-mana-liya') },
  { slug: 'aangan-mein-pyaar-ka-izhaar', order: 9, minutes: 2, rating: 4.9, reviews: 356, genre: 'romance', mature: true, ...storyAsset('aangan-mein-pyaar-ka-izhaar') },
  { slug: 'akele-kamre-mein-ek-mulaqaat', order: 10, minutes: 3, rating: 4.8, reviews: 294, genre: 'romance', mature: true, ...storyAsset('akele-kamre-mein-ek-mulaqaat') },
  { slug: 'akele-mein-kahi-dil-ki-baat', order: 11, minutes: 2, rating: 4.7, reviews: 211, genre: 'romance', mature: true, ...storyAsset('akele-mein-kahi-dil-ki-baat') },
  { slug: 'bahu-ki-saheli-sang-pyaar-bhari-shaam', order: 12, minutes: 3, rating: 4.8, reviews: 267, genre: 'family', mature: true, ...storyAsset('bahu-ki-saheli-sang-pyaar-bhari-shaam') },
  { slug: 'balcony-mein-pyaar-ka-izhaar', order: 13, minutes: 2, rating: 4.9, reviews: 382, genre: 'romance', mature: true, ...storyAsset('balcony-mein-pyaar-ka-izhaar') },
  { slug: 'behan-ki-saheli-se-ghar-mein-hua-ishq', order: 14, minutes: 3, rating: 4.7, reviews: 229, genre: 'romance', mature: true, ...storyAsset('behan-ki-saheli-se-ghar-mein-hua-ishq') },
  { slug: 'bhabhi-aakhir-maan-hi-gayin', order: 15, minutes: 2, rating: 4.6, reviews: 178, genre: 'family', mature: true, ...storyAsset('bhabhi-aakhir-maan-hi-gayin') },
  { slug: 'bhabhi-ke-mayke-mein-hua-ishq', order: 16, minutes: 3, rating: 4.8, reviews: 304, genre: 'family', mature: true, ...storyAsset('bhabhi-ke-mayke-mein-hua-ishq') },
  { slug: 'bhabhi-ki-behan-aaj-aakhir-maan-hi-gayi', order: 17, minutes: 3, rating: 4.7, reviews: 245, genre: 'family', mature: true, ...storyAsset('bhabhi-ki-behan-aaj-aakhir-maan-hi-gayi') },
  { slug: 'bhabhi-ki-behan-sang-rasoi-mein-chhupa-pyaar', order: 18, minutes: 3, rating: 4.9, reviews: 338, genre: 'kitchen', mature: true, ...storyAsset('bhabhi-ki-behan-sang-rasoi-mein-chhupa-pyaar') },
  { slug: 'bhabhi-ki-behan-se-office-mein-ishq', order: 19, minutes: 3, rating: 4.8, reviews: 287, genre: 'office', mature: true, ...storyAsset('bhabhi-ki-behan-se-office-mein-ishq') },
  { slug: 'bhabhi-ki-saheli-se-pehli-mulaqaat', order: 20, minutes: 2, rating: 4.7, reviews: 219, genre: 'romance', mature: true, ...storyAsset('bhabhi-ki-saheli-se-pehli-mulaqaat') },
  { slug: 'bhabhi-ne-aaj-rasoi-mein-bula-hi-liya', order: 21, minutes: 3, rating: 4.8, reviews: 342, genre: 'kitchen', mature: true, ...storyAsset('bhabhi-ne-aaj-rasoi-mein-bula-hi-liya') },
  { slug: 'bhabhi-ne-kitchen-mein-pyaar-jataya', order: 22, minutes: 2, rating: 4.9, reviews: 365, genre: 'kitchen', mature: true, ...storyAsset('bhabhi-ne-kitchen-mein-pyaar-jataya') },
  { slug: 'bhabhi-sang-kamre-mein-pyaar', order: 23, minutes: 3, rating: 4.8, reviews: 312, genre: 'family', mature: true, ...storyAsset('bhabhi-sang-kamre-mein-pyaar') },
  { slug: 'bhai-ki-saheli-se-khidki-ke-paas-izhaar', order: 24, minutes: 3, rating: 4.7, reviews: 248, genre: 'romance', mature: true, ...storyAsset('bhai-ki-saheli-se-khidki-ke-paas-izhaar') },
  { slug: 'bhai-ki-shaadi-mein-mili-dilruba', order: 25, minutes: 3, rating: 4.9, reviews: 410, genre: 'family', mature: true, ...storyAsset('bhai-ki-shaadi-mein-mili-dilruba') },
  { slug: 'bhaiya-ki-saali-sang-khidki-par-ishq', order: 26, minutes: 2, rating: 4.6, reviews: 189, genre: 'family', mature: true, ...storyAsset('bhaiya-ki-saali-sang-khidki-par-ishq') },
  { slug: 'bhatiji-ki-saheli-sang-yaadgaar-raat', order: 27, minutes: 3, rating: 4.8, reviews: 276, genre: 'romance', mature: true, ...storyAsset('bhatiji-ki-saheli-sang-yaadgaar-raat') },
  { slug: 'bua-ke-ghar-mili-dil-ki-rani', order: 28, minutes: 3, rating: 4.7, reviews: 230, genre: 'family', mature: true, ...storyAsset('bua-ke-ghar-mili-dil-ki-rani') },
  { slug: 'chachi-aakhir-maan-hi-gayi', order: 29, minutes: 3, rating: 4.8, reviews: 195, genre: 'family', mature: true, ...storyAsset('chachi-aakhir-maan-hi-gayi') },
  { slug: 'chachi-ke-ghar-woh-khaas-mulaqaat', order: 30, minutes: 3, rating: 4.6, reviews: 164, genre: 'family', mature: true, ...storyAsset('chachi-ke-ghar-woh-khaas-mulaqaat') },
  { slug: 'chachi-ki-behan-sang-aaine-ke-saamne-pyaar', order: 31, minutes: 2, rating: 4.9, reviews: 356, genre: 'family', mature: true, ...storyAsset('chachi-ki-behan-sang-aaine-ke-saamne-pyaar') },
  { slug: 'chachi-ki-dost-sang-hall-mein-dil-ki-baat', order: 32, minutes: 3, rating: 4.8, reviews: 294, genre: 'family', mature: true, ...storyAsset('chachi-ki-dost-sang-hall-mein-dil-ki-baat') },
  { slug: 'chachi-ki-padosan-sang-bagiche-mein-mohabbat', order: 33, minutes: 2, rating: 4.7, reviews: 211, genre: 'romance', mature: true, ...storyAsset('chachi-ki-padosan-sang-bagiche-mein-mohabbat') },
  { slug: 'chachi-ki-padosan-se-khaas-mulaqaat', order: 34, minutes: 3, rating: 4.8, reviews: 267, genre: 'romance', mature: true, ...storyAsset('chachi-ki-padosan-se-khaas-mulaqaat') },
  { slug: 'chachi-ki-saheli-sang-aangan-mein-mulaqaat', order: 35, minutes: 2, rating: 4.9, reviews: 382, genre: 'family', mature: true, ...storyAsset('chachi-ki-saheli-sang-aangan-mein-mulaqaat') },
  { slug: 'chachi-se-phir-hua-ishq', order: 36, minutes: 3, rating: 4.7, reviews: 229, genre: 'family', mature: true, ...storyAsset('chachi-se-phir-hua-ishq') },
  { slug: 'dewar-ki-saali-se-haveli-mein-hua-ishq', order: 37, minutes: 2, rating: 4.6, reviews: 178, genre: 'family', mature: true, ...storyAsset('dewar-ki-saali-se-haveli-mein-hua-ishq') },
  { slug: 'didi-ki-saheli-sang-kamre-mein-mohabbat', order: 38, minutes: 3, rating: 4.8, reviews: 304, genre: 'romance', mature: true, ...storyAsset('didi-ki-saheli-sang-kamre-mein-mohabbat') },
  { slug: 'gallery-mein-bhabhi-se-mulaqaat', order: 39, minutes: 3, rating: 4.7, reviews: 245, genre: 'family', mature: true, ...storyAsset('gallery-mein-bhabhi-se-mulaqaat') },
  { slug: 'gallery-mein-pyaar-bhare-pal', order: 40, minutes: 3, rating: 4.9, reviews: 338, genre: 'romance', mature: true, ...storyAsset('gallery-mein-pyaar-bhare-pal') },
  { slug: 'girlfriend-ne-phoolon-se-sajai-shaam', order: 41, minutes: 3, rating: 4.8, reviews: 287, genre: 'romance', mature: true, ...storyAsset('girlfriend-ne-phoolon-se-sajai-shaam') },
  { slug: 'jeeja-ki-behan-sang-pyaar-bhari-shaam', order: 42, minutes: 2, rating: 4.7, reviews: 219, genre: 'family', mature: true, ...storyAsset('jeeja-ki-behan-sang-pyaar-bhari-shaam') },
  { slug: 'kirayedar-aur-makan-malikin-ka-chhupa-pyaar', order: 43, minutes: 3, rating: 4.8, reviews: 342, genre: 'romance', mature: true, ...storyAsset('kirayedar-aur-makan-malikin-ka-chhupa-pyaar') },
  { slug: 'madam-ko-office-mein-mana-liya', order: 44, minutes: 2, rating: 4.9, reviews: 365, genre: 'office', mature: true, ...storyAsset('madam-ko-office-mein-mana-liya') },
  { slug: 'makan-malikin-ne-kamre-mein', order: 45, minutes: 3, rating: 4.7, reviews: 254, genre: 'romance', mature: true, ...storyAsset('makan-malikin-ne-kamre-mein') },
  { slug: 'mall-mein-girlfriend-ke-pyaar-bhare-pal', order: 46, minutes: 3, rating: 4.8, reviews: 298, genre: 'romance', mature: true, ...storyAsset('mall-mein-girlfriend-ke-pyaar-bhare-pal') },
  { slug: 'mami-ki-saheli-se-hui-mohabbat', order: 47, minutes: 2, rating: 4.6, reviews: 186, genre: 'family', mature: true, ...storyAsset('mami-ki-saheli-se-hui-mohabbat') },
  { slug: 'mausi-ke-ghar-mili-dil-ki-rani', order: 48, minutes: 3, rating: 4.8, reviews: 271, genre: 'family', mature: true, ...storyAsset('mausi-ke-ghar-mili-dil-ki-rani') },
  { slug: 'padosan-sang-dil-ki-baat', order: 49, minutes: 2, rating: 4.7, reviews: 234, genre: 'romance', mature: true, ...storyAsset('padosan-sang-dil-ki-baat') },
  { slug: 'padosan-sang-yaadgaar-raat', order: 50, minutes: 3, rating: 4.9, reviews: 349, genre: 'romance', mature: true, ...storyAsset('padosan-sang-yaadgaar-raat') },
  { slug: 'rasoi-mein-kaamwali-se-hua-ishq', order: 51, minutes: 3, rating: 4.7, reviews: 221, genre: 'kitchen', mature: true, ...storyAsset('rasoi-mein-kaamwali-se-hua-ishq') },
  { slug: 'rasoi-mein-pyaar-bhara-pal', order: 52, minutes: 2, rating: 4.8, reviews: 289, genre: 'kitchen', mature: true, ...storyAsset('rasoi-mein-pyaar-bhara-pal') },
  { slug: 'rasoi-mein-pyaar-bhare-pal', order: 53, minutes: 3, rating: 4.8, reviews: 305, genre: 'kitchen', mature: true, ...storyAsset('rasoi-mein-pyaar-bhare-pal') },
  { slug: 'rasoi-mein-pyaar-ka-izhaar', order: 54, minutes: 2, rating: 4.9, reviews: 374, genre: 'kitchen', mature: true, ...storyAsset('rasoi-mein-pyaar-ka-izhaar') },
  { slug: 'saali-ki-pyaari-naraazgi', order: 55, minutes: 3, rating: 4.7, reviews: 242, genre: 'family', mature: true, ...storyAsset('saali-ki-pyaari-naraazgi') },
  { slug: 'saali-ko-chhat-par', order: 56, minutes: 2, rating: 4.8, reviews: 263, genre: 'family', mature: true, ...storyAsset('saali-ko-chhat-par') },
  { slug: 'saali-maan-gayi', order: 57, minutes: 3, rating: 4.9, reviews: 391, genre: 'family', mature: true, ...storyAsset('saali-maan-gayi') },
  { slug: 'saali-se-dil-ki-baat', order: 58, minutes: 2, rating: 4.6, reviews: 192, genre: 'family', mature: true, ...storyAsset('saali-se-dil-ki-baat') },
  { slug: 'saali-se-hui-dil-ki-baat', order: 59, minutes: 3, rating: 4.8, reviews: 318, genre: 'family', mature: true, ...storyAsset('saali-se-hui-dil-ki-baat') },
  { slug: 'sofe-par-pyaar-bhare-pal', order: 60, minutes: 3, rating: 4.9, reviews: 357, genre: 'romance', mature: true, ...storyAsset('sofe-par-pyaar-bhare-pal') },
];

export const manifestBySlug = new Map(manifest.map((entry) => [entry.slug, entry]));
