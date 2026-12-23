export const CHARACTER_IMAGE_MAP: Record<string, string> = {
  "bombardiro-crocodilo": "/images/characters/bombardiro-crocodilo.webp",
  "tung-tung-sahur": "/images/characters/tung-tung-sahur.webp",
  "tralalero-tralala": "/images/characters/tralalero-tralala.webp",
  "ballerina-cappuccina": "/images/characters/ballerina-cappuccina.webp",
  "brr-brr-patapim": "/images/characters/brr-brr-patapim.webp",
  "cappuccino-assassino": "/images/characters/cappuccino-assassino.webp",
  "lirili-larila": "/images/characters/lirili-larila.webp",
  "bobrito-bandito": "/images/characters/bobrito-bandito.webp",
  "frulli-frulla": "/images/characters/frulli-frulla.webp",
  "la-vaca-saturno-saturnita": "/images/characters/la-vaca-saturno-saturnita.webp",
  "la-vaca-saturno-satalite": "/images/characters/la-vaca-saturno-saturnita.webp",
  "trippi-troppi": "/images/characters/trippi-troppi.webp",
  "chimpanzini-bananini": "/images/characters/chimpanzini-bananini.webp",
  "bombombini-gusini": "/images/characters/bombombini-gusini.webp",
  "frigo-camello": "/images/characters/frigo-camello.webp",
  "cocofanto-elefanto": "/images/characters/cocofanto-elefanto.webp",
  "boneca-ambalabu": "/images/characters/boneca-ambalabu.webp",
  "burbaloni-luliloli": "/images/characters/burbaloni-luliloli.webp",
  "glorbo-fruttodrillo": "/images/characters/glorbo-fruttodrillo.webp",
  "bananita-dolphina": "/images/characters/bananita-dolphina.webp",
  "giraffa-celeste": "/images/characters/giraffa-celeste.webp",
  "zibra-zubra-zibralini": "/images/characters/zibra-zubra-zibralini.webp",
};

export function getCharacterImage(slug: string): string | undefined {
  return CHARACTER_IMAGE_MAP[slug];
}
