import {
  ExternalLink,
  Heart,
  MailOpen,
  Music2,
  RotateCcw,
  Sparkles,
  WandSparkles,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { LetterEditor } from "@/components/letter-editor";
import {
  DEFAULT_LETTER,
  LETTER_STORAGE_KEY,
  normalizeLetterConfig,
  type LetterConfig,
} from "@/lib/letter-config";
import { cn } from "@/lib/utils";

const particles = [
  { left: 4, delay: -2, duration: 15, size: 17 },
  { left: 12, delay: -11, duration: 19, size: 12 },
  { left: 21, delay: -5, duration: 17, size: 22 },
  { left: 31, delay: -14, duration: 21, size: 13 },
  { left: 40, delay: -8, duration: 16, size: 18 },
  { left: 49, delay: -1, duration: 20, size: 11 },
  { left: 58, delay: -12, duration: 18, size: 20 },
  { left: 67, delay: -6, duration: 22, size: 14 },
  { left: 76, delay: -16, duration: 19, size: 24 },
  { left: 85, delay: -4, duration: 17, size: 13 },
  { left: 93, delay: -10, duration: 21, size: 18 },
  { left: 17, delay: -18, duration: 24, size: 15 },
  { left: 54, delay: -20, duration: 23, size: 16 },
  { left: 72, delay: -2, duration: 20, size: 12 },
];

function AmbientScene({ config }: { config: LetterConfig }) {
  const visibleParticles = Math.round((config.particleIntensity / 100) * particles.length);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      <span className="scene-orb scene-orb-one" />
      <span className="scene-orb scene-orb-two" />
      {config.theme === "night" &&
        Array.from({ length: 32 }, (_, index) => (
          <span
            key={index}
            className="star-dot"
            style={{
              left: `${(index * 37 + 7) % 98}%`,
              top: `${(index * 53 + 11) % 92}%`,
              animationDelay: `${-(index % 7) * 0.6}s`,
              opacity: 0.35 + (index % 4) * 0.12,
            }}
          />
        ))}
      {config.floatingHearts &&
        particles.slice(0, visibleParticles).map((particle, index) => (
          <Heart
            key={index}
            className="floating-particle fill-current text-love-accent/45"
            style={{
              left: `${particle.left}%`,
              width: particle.size,
              height: particle.size,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${particle.duration}s`,
            }}
          />
        ))}
    </div>
  );
}

function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="grid size-9 place-items-center rounded-full border border-love-border bg-paper/65 text-love-accent shadow-sm backdrop-blur-md">
        <Heart className="size-4 fill-current" aria-hidden="true" />
      </span>
      <span className="hidden leading-none min-[360px]:block">
        <span className="block font-handwritten text-xl font-bold">G + V</span>
        <span className="mt-1 block text-[8px] font-semibold uppercase tracking-[0.2em] opacity-60">
          nossa história
        </span>
      </span>
    </div>
  );
}

interface EnvelopeProps {
  config: LetterConfig;
  opening: boolean;
  onOpen: () => void;
}

function Envelope({ config, opening, onOpen }: EnvelopeProps) {
  return (
    <main className="relative z-10 flex min-h-svh w-full flex-col items-center justify-center px-5 pb-16 pt-28 sm:px-8">
      <div
        className={cn(
          "w-full max-w-[420px] text-center transition-all duration-700",
          opening && "envelope-stage-leaving",
        )}
      >
        <div className="mb-7 flex items-center justify-center gap-3 text-[9px] font-bold uppercase tracking-[0.28em] opacity-70 sm:text-[10px]">
          <span className="h-px w-8 bg-current opacity-30" />
          Uma carta especial para você
          <span className="h-px w-8 bg-current opacity-30" />
        </div>

        <button
          type="button"
          onClick={onOpen}
          disabled={opening}
          aria-label={`Abrir a carta para ${config.recipient}`}
          className={cn(
            "envelope group relative block aspect-[1.43/1] w-full rounded-[1.4rem] text-left focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-love-accent/25",
            opening && "envelope-opening",
          )}
        >
          <span className="absolute inset-0 overflow-hidden rounded-[1.4rem] border border-envelope-line bg-envelope shadow-envelope">
            <span className="absolute inset-0 bg-envelope-inner" />
            <span className="envelope-letter absolute inset-x-5 bottom-3 top-4 flex flex-col items-center rounded-t-xl border border-envelope-letter-line bg-paper px-5 pt-5 shadow-sm">
              <Heart className="size-5 fill-current text-love-accent/70" aria-hidden="true" />
              <span className="mt-3 h-px w-24 bg-love-accent/15" />
              <span className="mt-2 h-px w-32 bg-love-accent/15" />
              <span className="mt-2 h-px w-20 bg-love-accent/15" />
              <span className="mt-auto mb-4 font-handwritten text-lg text-love-accent/60">
                com amor
              </span>
            </span>
            <span className="envelope-pocket-left absolute inset-0 z-10 bg-envelope-pocket" />
            <span className="envelope-pocket-right absolute inset-0 z-10 bg-envelope-pocket" />
            <span className="envelope-pocket-bottom absolute inset-0 z-20 flex flex-col items-center justify-end bg-envelope-pocket-bottom px-4 pb-7 sm:pb-8">
              <span className="mb-1 text-[8px] font-bold uppercase tracking-[0.26em] text-envelope-ink/65">
                Com todo o meu amor
              </span>
              <span className="font-handwritten text-[2.15rem] font-bold leading-tight text-envelope-ink sm:text-[2.65rem]">
                Para: {config.recipient}{" "}
                <Heart
                  className="mb-1 inline size-5 fill-current text-love-accent sm:size-6"
                  aria-hidden="true"
                />
              </span>
            </span>
            <span className="envelope-flap absolute inset-0 z-30 bg-envelope-flap shadow-md" />
            <span className="absolute left-4 top-4 z-40 font-display text-[10px] font-semibold italic text-envelope-ink/40">
              G ♥ V
            </span>
          </span>

          <span className="wax-seal absolute left-1/2 top-[47%] z-40 grid size-[5.4rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-seal-highlight bg-seal text-seal-foreground shadow-seal transition-transform duration-300 group-hover:scale-105 group-active:scale-95 sm:size-24">
            <span className="wax-seal-ring absolute inset-1.5 rounded-full border border-seal-highlight/60" />
            <span className="relative flex flex-col items-center">
              <Heart className="size-6 fill-current" aria-hidden="true" />
              <span className="mt-1 text-[8px] font-bold uppercase tracking-[0.18em]">Abrir</span>
            </span>
          </span>
        </button>

        <div className="mt-8 flex flex-col items-center">
          <p className="flex items-center gap-2 text-xs font-semibold">
            <MailOpen className="size-4 text-love-accent" aria-hidden="true" />
            Toque no selo para abrir
          </p>
          <p className="mt-2 max-w-[270px] text-[10px] leading-relaxed opacity-60">
            Há algumas palavras que o coração guarda para dizer devagarinho.
          </p>
        </div>
      </div>

      <div className="absolute bottom-5 flex items-center gap-2 text-[8px] font-semibold uppercase tracking-[0.24em] opacity-45">
        <Sparkles className="size-3" aria-hidden="true" />
        Feita com amor, só para você
      </div>
    </main>
  );
}

interface OpenLetterProps {
  config: LetterConfig;
  onClose: () => void;
}

function OpenLetter({ config, onClose }: OpenLetterProps) {
  const paragraphs = config.body.split(/\n\s*\n/).filter(Boolean);

  return (
    <main className="relative z-10 mx-auto min-h-svh w-full max-w-3xl px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-28">
      <article
        className="letter-paper letter-arriving relative rounded-[1.8rem] border border-paper-line bg-paper px-5 py-7 text-paper-foreground shadow-paper sm:rounded-[2.2rem] sm:px-11 sm:py-11"
        tabIndex={-1}
      >
        <span className="paper-corner paper-corner-left" aria-hidden="true" />
        <span className="paper-corner paper-corner-right" aria-hidden="true" />

        <div
          className="relative mb-6 flex min-h-12 items-center justify-center text-center text-lg tracking-[0.15em] text-love-accent sm:text-xl"
          aria-label="Enfeites de coração"
        >
          {config.topBadges}
        </div>

        <div className="flex items-center justify-between gap-4 border-b border-paper-line pb-4 text-[9px] font-semibold uppercase tracking-[0.18em] text-paper-muted sm:text-[10px]">
          <span>{config.eyebrow}</span>
          <span className="hidden items-center gap-1.5 min-[420px]:flex">
            Para {config.recipient}{" "}
            <Heart className="size-3 fill-current text-love-accent" aria-hidden="true" />
          </span>
        </div>

        <header className="relative py-8 sm:py-10">
          <span className="mb-3 block text-[9px] font-bold uppercase tracking-[0.24em] text-love-accent">
            Uma declaração para você
          </span>
          <h1 className="max-w-xl font-handwritten text-4xl font-bold leading-[1.15] text-love-accent sm:text-5xl">
            {config.greeting}
          </h1>
          <span className="mt-5 block h-px w-16 bg-love-accent/45" />
        </header>

        {config.photos.length > 0 && (
          <section
            aria-label="Nossas fotos"
            className={cn("mb-9 grid gap-5 sm:mb-11", config.photos.length > 1 && "grid-cols-2")}
          >
            {config.photos.map((photo, index) => (
              <figure
                key={photo.id}
                className={cn(
                  "polaroid bg-polaroid p-2.5 pb-4 text-polaroid-foreground shadow-polaroid",
                  index % 2 === 0 ? "polaroid-left" : "polaroid-right",
                )}
              >
                <img
                  src={photo.src}
                  alt={photo.caption || `Um momento especial com ${config.recipient}`}
                  className="aspect-[4/3] w-full rounded-sm object-cover"
                />
                <figcaption className="px-1 pb-1 pt-3 text-center font-handwritten text-lg leading-tight">
                  {photo.caption || "Um pedacinho da nossa história"}
                </figcaption>
              </figure>
            ))}
          </section>
        )}

        <div className={cn("letter-body text-paper-foreground", `letter-font-${config.font}`)}>
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className={cn(
                index === 0 &&
                  "first-letter:float-left first-letter:mr-2 first-letter:font-display first-letter:text-6xl first-letter:font-semibold first-letter:leading-[0.85] first-letter:text-love-accent",
              )}
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="mt-10 border-t border-paper-line pt-7 text-right sm:mt-12">
          <p className="font-display text-base italic text-paper-muted">{config.closing}</p>
          <p className="mt-1 font-handwritten text-4xl font-bold text-love-accent sm:text-5xl">
            {config.signature}
          </p>
          <div className="mt-3 text-lg tracking-[0.12em]">{config.bottomBadges}</div>
        </div>

        <aside
          className="mt-9 rounded-3xl border border-paper-line bg-love-soft/45 p-4 sm:flex sm:items-center sm:justify-between sm:gap-5 sm:p-5"
          aria-label="Nossa música"
        >
          <div className="flex items-center gap-3.5">
            <span className="music-disc grid size-12 shrink-0 place-items-center rounded-full text-love-accent-foreground shadow-md">
              <Music2 className="size-5" aria-hidden="true" />
            </span>
            <div>
              <span className="text-[8px] font-bold uppercase tracking-[0.22em] text-love-accent">
                Trilha sonora desta carta
              </span>
              <p className="mt-1 font-display text-lg font-semibold leading-tight">
                {config.songTitle}
              </p>
              <p className="mt-0.5 text-[11px] text-paper-muted">{config.songArtist}</p>
            </div>
          </div>
          <a
            href={config.songUrl}
            target="_blank"
            rel="noreferrer"
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-love-accent px-4 py-3 text-[11px] font-bold text-love-accent-foreground transition hover:-translate-y-0.5 hover:bg-love-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-love-accent focus-visible:ring-offset-2 sm:mt-0 sm:w-auto"
          >
            Ouvir no YouTube <ExternalLink className="size-3.5" aria-hidden="true" />
          </a>
        </aside>
      </article>

      <div className="mt-7 flex justify-center">
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 rounded-full border border-love-border bg-paper/55 px-5 py-3 text-[10px] font-bold uppercase tracking-[0.14em] text-scene-foreground shadow-sm backdrop-blur-md transition hover:bg-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-love-accent"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
          Fechar o envelope
        </button>
      </div>
    </main>
  );
}

export function LoveLetter() {
  const [config, setConfig] = useState<LetterConfig>(DEFAULT_LETTER);
  const [draft, setDraft] = useState<LetterConfig>(DEFAULT_LETTER);
  const [stage, setStage] = useState<"closed" | "opening" | "open">("closed");
  const [editorOpen, setEditorOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);
  const openTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const noticeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LETTER_STORAGE_KEY);
      if (saved) {
        const restored = normalizeLetterConfig(JSON.parse(saved));
        setConfig(restored);
        setDraft(restored);
      }
    } catch {
      localStorage.removeItem(LETTER_STORAGE_KEY);
    }
    return () => {
      if (openTimer.current) clearTimeout(openTimer.current);
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
    };
  }, []);

  function openLetter() {
    if (stage !== "closed") return;
    setStage("opening");
    openTimer.current = setTimeout(() => {
      setStage("open");
      window.scrollTo({ top: 0, behavior: "instant" });
    }, 760);
  }

  function closeLetter() {
    if (openTimer.current) clearTimeout(openTimer.current);
    setStage("closed");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openEditor() {
    setDraft(config);
    setEditorOpen(true);
  }

  function saveLetter(nextConfig: LetterConfig) {
    const normalized = normalizeLetterConfig(nextConfig);
    try {
      localStorage.setItem(LETTER_STORAGE_KEY, JSON.stringify(normalized));
      setConfig(normalized);
      setDraft(normalized);
      setSavedNotice(true);
      if (noticeTimer.current) clearTimeout(noticeTimer.current);
      noticeTimer.current = setTimeout(() => setSavedNotice(false), 3500);
      return true;
    } catch {
      return false;
    }
  }

  return (
    <div
      data-theme={config.theme}
      className="love-letter-app relative min-h-svh overflow-x-hidden bg-scene font-sans text-scene-foreground"
    >
      <AmbientScene config={config} />

      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-2 px-4 pt-[max(1rem,env(safe-area-inset-top))] sm:px-7">
        <Brand />
        <div className="flex items-center gap-2">
          {stage === "open" && (
            <a
              href={config.songUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`Ouvir ${config.songTitle}`}
              className="grid size-10 place-items-center rounded-full border border-love-border bg-paper/70 text-love-accent shadow-sm backdrop-blur-md transition hover:bg-paper sm:flex sm:w-auto sm:gap-2 sm:px-4 sm:text-[10px] sm:font-bold sm:uppercase sm:tracking-wider"
            >
              <Music2 className="size-4" aria-hidden="true" />
              <span className="hidden sm:inline">Nossa música</span>
            </a>
          )}
          <button
            type="button"
            onClick={openEditor}
            className="inline-flex h-10 items-center gap-2 rounded-full bg-love-accent px-3.5 text-[10px] font-bold uppercase tracking-wider text-love-accent-foreground shadow-love-button transition hover:-translate-y-0.5 hover:bg-love-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-love-accent focus-visible:ring-offset-2 sm:px-4"
          >
            <WandSparkles className="size-4" aria-hidden="true" />
            Personalizar
          </button>
        </div>
      </header>

      {stage === "open" ? (
        <OpenLetter config={config} onClose={closeLetter} />
      ) : (
        <Envelope config={config} opening={stage === "opening"} onOpen={openLetter} />
      )}

      {savedNotice && (
        <div
          role="status"
          className="fixed bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-love-accent px-5 py-3 text-[11px] font-bold text-love-accent-foreground shadow-love-button"
        >
          <Heart className="size-3.5 fill-current" aria-hidden="true" />
          Sua carta foi salva neste aparelho
        </div>
      )}

      <LetterEditor
        open={editorOpen}
        onOpenChange={setEditorOpen}
        draft={draft}
        onDraftChange={setDraft}
        onSave={saveLetter}
      />
    </div>
  );
}
