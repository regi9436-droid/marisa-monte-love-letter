export type LetterTheme = "hearts" | "vintage" | "night" | "minimal";
export type LetterFont = "serif" | "handwritten" | "sans";

export interface LetterPhoto {
  id: string;
  src: string;
  caption: string;
}

export interface LetterConfig {
  theme: LetterTheme;
  font: LetterFont;
  floatingHearts: boolean;
  particleIntensity: number;
  recipient: string;
  eyebrow: string;
  greeting: string;
  body: string;
  closing: string;
  signature: string;
  topBadges: string;
  bottomBadges: string;
  songTitle: string;
  songArtist: string;
  songUrl: string;
  photos: LetterPhoto[];
}

export const LETTER_STORAGE_KEY = "carta-para-vitor-v2";

export const DEFAULT_LETTER: LetterConfig = {
  theme: "hearts",
  font: "handwritten",
  floatingHearts: true,
  particleIntensity: 55,
  recipient: "Vitor",
  eyebrow: "Para sempre, nós dois",
  greeting: "Meu amor, Vitor...",
  body: `Vitor, escrevo essa carta para você não esquecer o quanto você é amado por mim. ❤️

Eu sei que a correria do meu dia a dia às vezes faz parecer que eu não demonstro tanto, e que em alguns momentos eu acabo não tendo toda a paciência do mundo na hora de saber lidar com você. Mas é só o meu jeito mais fechada e simplona de ser, e eu não nego isso. Mesmo assim, quero que você sinta o quanto eu te amo. 🥺

Mesmo quando a gente está distante, eu quero que você se sinta muito amado por mim. Por onde você for, lembre de mim e se cuide direitinho — nada de fazer nenhuma doideira ou loucura por aí, viu? 🫂

Saiba que aqui tem alguém esperando por você, contando os momentos para matar a saudade com os seus abraços, os seus beijos e todas as suas falas. Quero que, mesmo longe, você sinta como se eu estivesse bem aí pertinho, ouvindo cada fala minha, cada risada minha e cada abraço meu.`,
  closing: "Para sempre sua,",
  signature: "Do seu amor",
  topBadges: "❤️  💞  💌  💕  ❤️",
  bottomBadges: "💖  🫂  💋",
  songTitle: "Pelo Tempo Que Durar",
  songArtist: "Marisa Monte",
  songUrl: "https://youtu.be/iy_pSTFUvJE?is=xehfwSoq8IEHOAZU",
  photos: [
    {
      id: "foto-1",
      src: "./IMG_20250803_221506.jpg",
      caption: "Nossa primeira fotinha 😅",
    },
    {
      id: "foto-2",
      src: "./IMG-20260131-WA0010~2.jpg",
      caption: "Eu demonstrando meu amor, coisa rara né?",
    },
    {
      id: "foto-3",
      src: "./IMG_20260613_165616089_HDR.jpg",
      caption: "Nós no Caparaó 🧀🍷",
    },
    {
      id: "foto-4",
      src: "./IMG_20260725_010020889.jpg",
      caption: "Nós dois ♥️",
    },
  ],
};

const themes: LetterTheme[] = ["hearts", "vintage", "night", "minimal"];
const fonts: LetterFont[] = ["serif", "handwritten", "sans"];

function text(value: unknown, fallback: string, maxLength = 5000) {
  return typeof value === "string" && value.trim() ? value.slice(0, maxLength) : fallback;
}

function safeUrl(value: unknown) {
  if (typeof value !== "string") return DEFAULT_LETTER.songUrl;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:"
      ? url.toString()
      : DEFAULT_LETTER.songUrl;
  } catch {
    return DEFAULT_LETTER.songUrl;
  }
}

export function normalizeLetterConfig(value: unknown): LetterConfig {
  if (!value || typeof value !== "object") return DEFAULT_LETTER;
  const input = value as Partial<LetterConfig>;
  const photos = Array.isArray(input.photos)
    ? input.photos
        .filter((photo): photo is LetterPhoto =>
          Boolean(
            photo &&
            typeof photo === "object" &&
            typeof photo.id === "string" &&
            typeof photo.src === "string" &&
            (photo.src.startsWith("data:image/") ||
              photo.src.startsWith("https://") ||
              photo.src.startsWith("./") ||
              photo.src.startsWith("/")),
          ),
        )
        .slice(0, 4)
        .map((photo) => ({
          id: photo.id,
          src: photo.src,
          caption: typeof photo.caption === "string" ? photo.caption.slice(0, 120) : "",
        }))
    : DEFAULT_LETTER.photos;

  return {
    theme: themes.includes(input.theme as LetterTheme)
      ? (input.theme as LetterTheme)
      : DEFAULT_LETTER.theme,
    font: fonts.includes(input.font as LetterFont)
      ? (input.font as LetterFont)
      : DEFAULT_LETTER.font,
    floatingHearts:
      typeof input.floatingHearts === "boolean"
        ? input.floatingHearts
        : DEFAULT_LETTER.floatingHearts,
    particleIntensity:
      typeof input.particleIntensity === "number"
        ? Math.min(100, Math.max(15, input.particleIntensity))
        : DEFAULT_LETTER.particleIntensity,
    recipient: text(input.recipient, DEFAULT_LETTER.recipient, 60),
    eyebrow: text(input.eyebrow, DEFAULT_LETTER.eyebrow, 100),
    greeting: text(input.greeting, DEFAULT_LETTER.greeting, 140),
    body: text(input.body, DEFAULT_LETTER.body),
    closing: text(input.closing, DEFAULT_LETTER.closing, 100),
    signature: text(input.signature, DEFAULT_LETTER.signature, 60),
    topBadges:
      typeof input.topBadges === "string" ? input.topBadges.slice(0, 40) : DEFAULT_LETTER.topBadges,
    bottomBadges:
      typeof input.bottomBadges === "string"
        ? input.bottomBadges.slice(0, 40)
        : DEFAULT_LETTER.bottomBadges,
    songTitle: text(input.songTitle, DEFAULT_LETTER.songTitle, 120),
    songArtist: text(input.songArtist, DEFAULT_LETTER.songArtist, 120),
    songUrl: safeUrl(input.songUrl),
    photos: photos.length > 0 ? photos : DEFAULT_LETTER.photos,
  };
}
