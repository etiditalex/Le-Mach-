export function cld(path: string, width = 1600) {
  return `https://res.cloudinary.com/dyfnobo9r/image/upload/f_auto,q_auto,w_${width}/${path}`;
}

export const photos = {
  gardens: cld("v1773406693/LEMACHGARDENS136of562_u52vrl.jpg", 2000),
  gardensWalk: cld("v1773406693/LEMACHGARDENS12of562_ddnbmc.jpg", 1800),
  pool: cld("v1756012069/images_11_zaumgq.jpg", 1800),
  poolDeck: cld("v1756014497/IMG_2954_y59iig.jpg", 1600),
  restaurant: cld("v1756014494/IMG_2948_kzpa8s.jpg", 1800),
  dining: cld("v1756014496/IMG_20250710_182533_vsppzh.jpg", 1600),
  food: cld("v1790422520/lemach_food_landscape_1-150kb_k9vmzh.jpg", 1800),
  bar: cld("v1773406091/LEMACHGARDENS190of562_sdatzg.jpg", 1600),
  standard: cld("v1773837496/LEMACHGARDENS12of5621_d09e4v.jpg", 1600),
  standardAlt: cld("v1773837495/LEMACHGARDENS7of562_cohiqd.jpg", 1600),
  deluxe: cld("v1773839990/LEMACHGARDENS333of562_kjjury.jpg", 1600),
  deluxeAlt: cld("v1773405758/LEMACHGARDENS272of562_oerxub.jpg", 1600),
  family: cld("v1773839988/LEMACHGARDENS301of562_w5lzhz.jpg", 1600),
  familyAlt: cld("v1773839989/LEMACHGARDENS330of562_j5zdhm.jpg", 1600),
  boardroom: cld("v1773841224/Boardroom_2_ybp800.jpg", 1800),
  conference: cld("v1773406340/LEMACHGARDENS99of562_d80jsm.jpg", 1600),
};
