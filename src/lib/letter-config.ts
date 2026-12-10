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
  theme: "hearts", // Opções: "hearts" | "vintage" | "night" | "minimal"
  font: "handwritten", // Opções: "handwritten" | "serif" | "sans"
  floatingHearts: true,
  particleIntensity: 55,
  recipient: "Vitor",
  eyebrow: "Para sempre, nós dois",
  greeting: "Meu amor, Vitor...",
  body: `Tem gente que chega de mansinho e, sem pedir licença, transforma tudo. Você chegou assim na minha vida: trouxe cor para os dias comuns e um jeito novo de chamar o mundo de nosso.

Eu amo a vida que a gente inventa nas coisas simples. Nas conversas que fazem a hora passar sem pressa, nas risadas que só nós entendemos e no carinho que cabe até num olhar.

Se eu pudesse escolher de novo, entre todos os caminhos possíveis, eu ainda escolheria o que me leva até você. Que a gente continue se encontrando todos os dias, mesmo nos dias difíceis, e nunca perca a delicadeza de cuidar do nosso amor.

Você é o meu lugar favorito no mundo. Hoje, amanhã e pelo tempo que durar.`,
  closing: "do seu amor,",
  signature: "Gege",
  topBadges: "❤️  💕  ✨  💕  ❤️",
  bottomBadges: "💖  🫂  💋",
  songTitle: "Pelo Tempo Que Durar",
  songArtist: "Marisa Monte",
  songUrl: "https://www.youtube.com/watch?v=xyRYYS1qnKA",
  photos: [
    {
      id: "foto-1",
      src: "./foto1.jpg",
      caption: "Nós dois ❤️",
    },
    {
      id: "foto-2",
      src: "./foto2.jpg",
      caption: "Cada momento ao seu lado",
    },
    {
      id: "foto-3",
      src: "./foto3.jpg",
      caption: "Meu lugar favorito",
    },
    {
      id: "foto-4",
      src: "./foto4.jpg",
      caption: "Pelo tempo que durar ✨"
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
