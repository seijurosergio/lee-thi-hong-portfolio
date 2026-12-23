export type SocialId = 'tiktok' | 'whatsapp' | 'instagram' | 'snapchat'

export interface Social {
  id: SocialId
  name: string
  handle: string
  href: string
  note: string
}

export const socials: Social[] = [
  { id: 'tiktok', name: 'TikTok', handle: '@senegalaise001', href: 'https://www.tiktok.com/@senegalaise001', note: 'Vlogs, glow & vibes' },
  { id: 'instagram', name: 'Instagram', handle: '@jxtotaku', href: 'https://www.instagram.com/jxtotaku/', note: 'Looks & portraits' },
  { id: 'snapchat', name: 'Snapchat', handle: 'leeotakugirl', href: 'https://www.snapchat.com/add/leeotakugirl', note: 'Le quotidien, sans filtre' },
  { id: 'whatsapp', name: 'WhatsApp', handle: 'Écrire un message', href: 'https://wa.me/221784277866', note: 'Collaborations & presse' },
]

export const identity = {
  fullName: 'Lee Thi Hong',
  role: 'Créatrice de contenu',
  location: 'Sénégal',
  birthday: '22 mars',
}

export const stats = [
  { value: 14.6, decimals: 1, suffix: 'K', label: 'abonnés sur TikTok', platform: 'tiktok' as SocialId, kind: 'followers' },
  { value: 149.7, decimals: 1, suffix: 'K', label: 'j’aime sur TikTok', platform: 'tiktok' as SocialId, kind: 'likes' },
  { value: 3195, decimals: 0, suffix: '', label: 'abonnés sur Instagram', platform: 'instagram' as SocialId, kind: 'followers' },
]

export const nameStory = [
  { word: 'Lee', glyph: '', meaning: 'Le prénom', text: 'Court, direct, mémorable. Le nom qu’on retient après une seule vidéo.' },
  { word: 'Thi', glyph: '', meaning: 'La douceur', text: 'La marque du féminin, la fille. Et, dans un autre sens, la poésie : la douceur, l’art, la sensibilité.' },
  { word: 'Hong', glyph: '紅', meaning: 'Le rouge', text: 'La fleur rouge, la rose. Puis la chance, le bonheur, la passion, la réussite et l’énergie positive.' },
]

export interface Pillar {
  id: string
  word: string
  title: string
  text: string
  media: string
  video?: boolean
}

export const pillars: Pillar[] = [
  { id: 'vlog', word: 'Vlog', title: 'Le quotidien, en mieux.', text: 'Sorties, découvertes, petits moments. Le Sénégal raconté de près.', media: '/images/jxtotaku_DRVYaa6jJN8_01.mp4', video: true },
  { id: 'glow', word: 'Glow', title: 'La peau qui parle.', text: 'Skincare, lumière naturelle, gloss. La beauté sans en faire trop.', media: '/images/portrait-10.jpg' },
  { id: 'ootd', word: 'OOTD', title: 'Une tenue, une humeur.', text: 'Composer un look, c’est raconter quelque chose. Chaque jour, une histoire.', media: '/images/jxtotaku_DZXYBQZDTOu_02.jpg' },
  { id: 'vibes', word: 'Vibes', title: 'L’énergie avant tout.', text: 'Musique, anime, rires. Ce qu’on ressent compte plus que ce qu’on voit.', media: '/images/lee-reel-02.mp4', video: true },
]

export type GalleryTag = 'Glow' | 'Looks' | 'Moments'
export const galleryFilters = ['Tout', 'Glow', 'Looks', 'Moments'] as const
export type GalleryFilter = (typeof galleryFilters)[number]

export interface Photo {
  src: string
  tag: GalleryTag
  alt: string
  wide?: boolean
}

export const photos: Photo[] = [
  { src: '/images/jxtotaku_DWl1FE0jNIs_02.jpg', tag: 'Glow', alt: 'Lee Thi Hong, portrait studio, gloss et collier' },
  { src: '/images/jxtotaku_DOCAXk-DNbq_01.jpg', tag: 'Glow', alt: 'Lee Thi Hong, voile et haut fleuri, lumière du soir' },
  { src: '/images/jxtotaku_DZXYBQZDTOu_02.jpg', tag: 'Looks', alt: 'Lee Thi Hong, blouse orange et sac blanc devant une porte en bois' },
  { src: '/images/portrait-11.jpg', tag: 'Glow', alt: 'Lee Thi Hong, boucles naturelles et top crochet' },
  { src: '/images/jxtotaku_DbOEcgpjX8z_01.jpg', tag: 'Moments', alt: 'Lee Thi Hong derrière un appareil photo, noir et blanc' },
  { src: '/images/portrait-01.jpg', tag: 'Looks', alt: 'Lee Thi Hong en sweat rouge, assise sur une voiture' },
  { src: '/images/portrait-10.jpg', tag: 'Glow', alt: 'Lee Thi Hong, profil au soleil, débardeur gris' },
  { src: '/images/jxtotaku_DdrFHgiAnjj_05.jpg', tag: 'Looks', alt: 'Lee Thi Hong, selfie miroir, tenue noire et sac crochet' },
  { src: '/images/jxtotaku_DW3cMC-DO2H_03.jpg', tag: 'Moments', alt: 'Lee Thi Hong, moment capturé', wide: true },
  { src: '/images/portrait-04.jpg', tag: 'Looks', alt: 'Lee Thi Hong, chemise bleue et lunettes' },
  { src: '/images/jxtotaku_DZXYBQZDTOu_06.jpg', tag: 'Moments', alt: 'Sculpture en métal photographiée lors d’une sortie' },
  { src: '/images/jxtotaku_DWl1FE0jNIs_01.jpg', tag: 'Glow', alt: 'Lee Thi Hong, portrait' },
  { src: '/images/jxtotaku_DZXYBQZDTOu_03.jpg', tag: 'Looks', alt: 'Lee Thi Hong, look du jour' },
  { src: '/images/jxtotaku_DW3cMC-DO2H_04.jpg', tag: 'Moments', alt: 'Lee Thi Hong, moment capturé', wide: true },
  { src: '/images/jxtotaku_DWl1FE0jNIs_03.jpg', tag: 'Glow', alt: 'Lee Thi Hong, portrait' },
  { src: '/images/jxtotaku_DdrFHgiAnjj_02.jpg', tag: 'Looks', alt: 'Lee Thi Hong, look du jour' },
  { src: '/images/portrait-03.jpg', tag: 'Moments', alt: 'Lee Thi Hong' },
]

export const cosplay = {
  done: 'Yoruichi',
  inspiration: 'Marin Kitagawa',
  inspirationFrom: 'My Dress-Up Darling',
  inspirationWhy: 'Pour son style, son art du cosplay et son assurance.',
  anime: 'Demon Slayer',
  characters: ['Mikasa', 'Tsunade', 'Kaguya', 'Yoruichi', 'Hinata Hyūga', 'Nobara', 'Yor Forger'],
  images: ['/images/Kitagawa Marin Wallpaper.jpg', '/images/kitagawa marin1.jpg'],
}

export const interests = ['Mode', 'Cosplay', 'Anime', 'Manga', 'Musique', 'Sport', 'Cuisine', 'Sorties', 'Beauté', 'Lecture', 'Vlogs']
export const musicArtist = 'Viviane Chidid'
