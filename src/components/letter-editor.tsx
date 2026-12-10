import * as DialogPrimitive from "@radix-ui/react-dialog";
import {
  Camera,
  Check,
  ExternalLink,
  Heart,
  ImagePlus,
  LoaderCircle,
  Music2,
  Palette,
  RotateCcw,
  Save,
  Trash2,
  Type,
  X,
} from "lucide-react";
import { useRef, useState, type ChangeEvent } from "react";

import {
  DEFAULT_LETTER,
  type LetterConfig,
  type LetterFont,
  type LetterTheme,
} from "@/lib/letter-config";
import { cn } from "@/lib/utils";

type EditorTab = "style" | "photos" | "text" | "music";

interface LetterEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  draft: LetterConfig;
  onDraftChange: (config: LetterConfig) => void;
  onSave: (config: LetterConfig) => boolean;
}

const themeOptions: Array<{
  id: LetterTheme;
  name: string;
  description: string;
  symbol: string;
}> = [
  { id: "hearts", name: "Corações", description: "Rosa, delicado e romântico", symbol: "♥" },
  { id: "vintage", name: "Vintage", description: "Papel antigo e nostalgia", symbol: "✦" },
  { id: "night", name: "Noite estrelada", description: "Luar e brilho a dois", symbol: "☾" },
  { id: "minimal", name: "Minimalista", description: "Leve, clean e apaixonado", symbol: "♡" },
];

const tabs: Array<{ id: EditorTab; label: string; icon: typeof Palette }> = [
  { id: "style", label: "Estilo", icon: Palette },
  { id: "photos", label: "Fotos", icon: Camera },
  { id: "text", label: "Carta", icon: Type },
  { id: "music", label: "Música", icon: Music2 },
];

const fieldClass =
  "mt-2 w-full rounded-2xl border border-input bg-background px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-editor-accent focus:ring-2 focus:ring-editor-accent/15";

function fileToDataUrl(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error("Não foi possível ler esta foto."));
    reader.readAsDataURL(file);
  });
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("Não foi possível abrir esta foto."));
    image.src = src;
  });
}

async function compressPhoto(file: File) {
  if (!file.type.startsWith("image/")) throw new Error("Escolha apenas arquivos de imagem.");
  if (file.size > 10 * 1024 * 1024) throw new Error("A foto deve ter no máximo 10 MB.");

  const source = await fileToDataUrl(file);
  const image = await loadImage(source);
  const scale = Math.min(1, 1200 / Math.max(image.naturalWidth, image.naturalHeight));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
  canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Seu navegador não conseguiu preparar esta foto.");
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL("image/jpeg", 0.8);
}

export function LetterEditor({
  open,
  onOpenChange,
  draft,
  onDraftChange,
  onSave,
}: LetterEditorProps) {
  const [activeTab, setActiveTab] = useState<EditorTab>("style");
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  function update<K extends keyof LetterConfig>(key: K, value: LetterConfig[K]) {
    onDraftChange({ ...draft, [key]: value });
  }

  async function addPhotos(event: ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (!selected.length) return;

    const available = Math.max(0, 4 - draft.photos.length);
    if (!available) {
      setMessage("Você já escolheu as quatro fotos. Remova uma para trocar.");
      return;
    }

    setUploading(true);
    setMessage("");
    try {
      const added = [];
      for (const file of selected.slice(0, available)) {
        const src = await compressPhoto(file);
        added.push({
          id: globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${added.length}`,
          src,
          caption: "",
        });
      }
      update("photos", [...draft.photos, ...added]);
      if (selected.length > available)
        setMessage("Foram adicionadas apenas as quatro primeiras fotos.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Não foi possível adicionar a foto.");
    } finally {
      setUploading(false);
    }
  }

  function save() {
    if (onSave(draft)) onOpenChange(false);
    else setMessage("Não foi possível salvar neste navegador. Tente usar menos fotos.");
  }

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-editor-overlay backdrop-blur-sm data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0" />
        <DialogPrimitive.Content
          className="fixed inset-x-0 bottom-0 z-50 mx-auto flex max-h-[94dvh] w-full max-w-2xl flex-col overflow-hidden rounded-t-[2rem] border border-editor-border bg-editor text-editor-foreground shadow-editor outline-none data-[state=closed]:animate-out data-[state=open]:animate-in data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom sm:inset-x-auto sm:bottom-auto sm:left-1/2 sm:top-1/2 sm:max-h-[90vh] sm:-translate-x-1/2 sm:-translate-y-1/2 sm:rounded-[2rem] sm:data-[state=closed]:zoom-out-95 sm:data-[state=open]:zoom-in-95"
          onOpenAutoFocus={() => setMessage("")}
        >
          <div className="flex items-start justify-between gap-4 border-b border-editor-border bg-editor-soft/55 px-5 py-5 sm:px-7">
            <div>
              <div className="mb-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.2em] text-editor-accent">
                <Heart className="size-3.5 fill-current" aria-hidden="true" />
                Feita por você
              </div>
              <DialogPrimitive.Title className="font-display text-2xl font-semibold tracking-tight">
                Personalize a sua carta
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="mt-1 text-xs text-muted-foreground">
                Cada detalhe pode contar um pedacinho da história de vocês.
              </DialogPrimitive.Description>
            </div>
            <DialogPrimitive.Close className="grid size-10 shrink-0 place-items-center rounded-full border border-editor-border bg-editor text-muted-foreground transition hover:text-editor-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editor-accent">
              <X className="size-4" aria-hidden="true" />
              <span className="sr-only">Fechar editor</span>
            </DialogPrimitive.Close>
          </div>

          <div
            className="flex shrink-0 gap-1 overflow-x-auto border-b border-editor-border px-3 pt-3"
            role="tablist"
            aria-label="Personalização"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-controls={`editor-panel-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setMessage("");
                  }}
                  className={cn(
                    "flex min-w-fit flex-1 items-center justify-center gap-2 rounded-t-2xl border-b-2 px-4 py-3 text-xs font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editor-accent",
                    active
                      ? "border-editor-accent bg-editor-soft/60 text-editor-accent"
                      : "border-transparent text-muted-foreground hover:bg-editor-soft/40 hover:text-editor-foreground",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="editor-scroll flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
            {activeTab === "style" && (
              <section id="editor-panel-style" role="tabpanel" className="space-y-7">
                <div>
                  <h3 className="text-sm font-bold">Qual clima combina com o amor de vocês?</h3>
                  <p className="mt-1 text-xs text-muted-foreground">
                    O envelope e o papel mudam juntos.
                  </p>
                  <div className="mt-4 grid grid-cols-2 gap-3">
                    {themeOptions.map((theme) => {
                      const selected = draft.theme === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => update("theme", theme.id)}
                          className={cn(
                            "group relative overflow-hidden rounded-3xl border-2 p-3 text-left transition hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editor-accent",
                            selected
                              ? "border-editor-accent bg-editor-soft/65"
                              : "border-editor-border bg-editor",
                          )}
                        >
                          <div
                            className="theme-preview mb-3 grid h-24 place-items-center rounded-2xl"
                            data-preview={theme.id}
                          >
                            <div className="theme-preview-letter grid h-14 w-20 place-items-center rounded-md">
                              <span className="font-handwritten text-2xl leading-none">
                                {theme.symbol}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold">{theme.name}</span>
                            {selected && (
                              <span className="grid size-5 place-items-center rounded-full bg-editor-accent text-editor-accent-foreground">
                                <Check className="size-3" aria-hidden="true" />
                              </span>
                            )}
                          </div>
                          <span className="mt-1 block text-[10px] leading-relaxed text-muted-foreground">
                            {theme.description}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="rounded-3xl border border-editor-border bg-editor-soft/45 p-5">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold">Corações pelo ar</h3>
                      <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                        Uma chuva delicada de carinho no fundo.
                      </p>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={draft.floatingHearts}
                      aria-label="Ativar corações flutuantes"
                      onClick={() => update("floatingHearts", !draft.floatingHearts)}
                      className={cn(
                        "relative h-7 w-12 shrink-0 rounded-full transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editor-accent focus-visible:ring-offset-2",
                        draft.floatingHearts ? "bg-editor-accent" : "bg-muted",
                      )}
                    >
                      <span
                        className={cn(
                          "absolute top-1 size-5 rounded-full bg-background shadow-sm transition-all",
                          draft.floatingHearts ? "left-6" : "left-1",
                        )}
                      />
                    </button>
                  </div>
                  <label
                    className={cn(
                      "mt-5 block transition",
                      !draft.floatingHearts && "pointer-events-none opacity-40",
                    )}
                  >
                    <span className="flex items-center justify-between text-xs font-semibold">
                      Quantidade de corações
                      <span className="text-editor-accent">{draft.particleIntensity}%</span>
                    </span>
                    <input
                      type="range"
                      min="15"
                      max="100"
                      step="5"
                      value={draft.particleIntensity}
                      onChange={(event) => update("particleIntensity", Number(event.target.value))}
                      className="mt-3 w-full accent-editor-accent"
                    />
                  </label>
                </div>
              </section>
            )}

            {activeTab === "photos" && (
              <section id="editor-panel-photos" role="tabpanel" className="space-y-5">
                <div>
                  <h3 className="text-sm font-bold">Os momentos favoritos de vocês</h3>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                    Adicione até quatro fotos. Elas ficam guardadas somente neste aparelho.
                  </p>
                </div>
                <input
                  ref={fileInput}
                  type="file"
                  accept="image/*"
                  multiple
                  className="sr-only"
                  onChange={addPhotos}
                />
                <button
                  type="button"
                  disabled={uploading || draft.photos.length >= 4}
                  onClick={() => fileInput.current?.click()}
                  className="flex w-full flex-col items-center rounded-3xl border-2 border-dashed border-editor-accent/35 bg-editor-soft/40 px-6 py-9 text-center transition hover:border-editor-accent hover:bg-editor-soft/70 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span className="mb-3 grid size-12 place-items-center rounded-full bg-editor text-editor-accent shadow-sm">
                    {uploading ? (
                      <LoaderCircle className="size-5 animate-spin" />
                    ) : (
                      <ImagePlus className="size-5" />
                    )}
                  </span>
                  <span className="text-sm font-bold">
                    {uploading ? "Preparando suas fotos..." : "Escolher fotos do aparelho"}
                  </span>
                  <span className="mt-1 text-[11px] text-muted-foreground">
                    JPG, PNG ou WEBP · até 10 MB por foto
                  </span>
                </button>

                {draft.photos.length > 0 && (
                  <div className="grid grid-cols-2 gap-4">
                    {draft.photos.map((photo, index) => (
                      <div
                        key={photo.id}
                        className="rounded-3xl border border-editor-border bg-editor p-2.5 shadow-sm"
                      >
                        <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
                          <img
                            src={photo.src}
                            alt={photo.caption || `Nossa foto ${index + 1}`}
                            className="size-full object-cover"
                          />
                          <button
                            type="button"
                            aria-label={`Remover foto ${index + 1}`}
                            onClick={() =>
                              update(
                                "photos",
                                draft.photos.filter((item) => item.id !== photo.id),
                              )
                            }
                            className="absolute right-2 top-2 grid size-8 place-items-center rounded-full bg-editor text-destructive shadow-md transition hover:scale-105"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                        <label className="mt-2 block">
                          <span className="sr-only">Legenda da foto {index + 1}</span>
                          <input
                            value={photo.caption}
                            maxLength={120}
                            placeholder="Escreva uma legenda..."
                            onChange={(event) =>
                              update(
                                "photos",
                                draft.photos.map((item) =>
                                  item.id === photo.id
                                    ? { ...item, caption: event.target.value }
                                    : item,
                                ),
                              )
                            }
                            className="w-full rounded-xl border border-transparent bg-editor-soft/50 px-3 py-2 text-[11px] outline-none placeholder:text-muted-foreground focus:border-editor-accent"
                          />
                        </label>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            )}

            {activeTab === "text" && (
              <section id="editor-panel-text" role="tabpanel" className="space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-bold">
                    Para quem é a carta?
                    <input
                      className={fieldClass}
                      value={draft.recipient}
                      maxLength={60}
                      onChange={(event) => update("recipient", event.target.value)}
                    />
                  </label>
                  <label className="text-xs font-bold">
                    Frase no topo
                    <input
                      className={fieldClass}
                      value={draft.eyebrow}
                      maxLength={100}
                      onChange={(event) => update("eyebrow", event.target.value)}
                    />
                  </label>
                </div>
                <label className="block text-xs font-bold">
                  Saudação
                  <input
                    className={cn(fieldClass, "font-handwritten text-xl")}
                    value={draft.greeting}
                    maxLength={140}
                    onChange={(event) => update("greeting", event.target.value)}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Sua declaração
                  <textarea
                    className={cn(fieldClass, "min-h-64 resize-y leading-7")}
                    value={draft.body}
                    maxLength={5000}
                    onChange={(event) => update("body", event.target.value)}
                  />
                  <span className="mt-1.5 block text-right text-[10px] font-normal text-muted-foreground">
                    {draft.body.length}/5000 caracteres
                  </span>
                </label>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-bold">
                    Despedida
                    <input
                      className={fieldClass}
                      value={draft.closing}
                      maxLength={100}
                      onChange={(event) => update("closing", event.target.value)}
                    />
                  </label>
                  <label className="text-xs font-bold">
                    Assinatura
                    <input
                      className={cn(fieldClass, "font-handwritten text-xl")}
                      value={draft.signature}
                      maxLength={60}
                      onChange={(event) => update("signature", event.target.value)}
                    />
                  </label>
                </div>
                <div>
                  <span className="text-xs font-bold">Letra da declaração</span>
                  <div className="mt-2 grid grid-cols-3 rounded-2xl bg-editor-soft p-1">
                    {(
                      [
                        ["serif", "Clássica"],
                        ["handwritten", "À mão"],
                        ["sans", "Moderna"],
                      ] as Array<[LetterFont, string]>
                    ).map(([font, label]) => (
                      <button
                        key={font}
                        type="button"
                        aria-pressed={draft.font === font}
                        onClick={() => update("font", font)}
                        className={cn(
                          "rounded-xl px-2 py-2.5 text-xs font-semibold transition",
                          draft.font === font
                            ? "bg-editor text-editor-accent shadow-sm"
                            : "text-muted-foreground",
                        )}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="text-xs font-bold">
                    Enfeites do início
                    <input
                      className={fieldClass}
                      value={draft.topBadges}
                      maxLength={40}
                      onChange={(event) => update("topBadges", event.target.value)}
                    />
                  </label>
                  <label className="text-xs font-bold">
                    Enfeites do final
                    <input
                      className={fieldClass}
                      value={draft.bottomBadges}
                      maxLength={40}
                      onChange={(event) => update("bottomBadges", event.target.value)}
                    />
                  </label>
                </div>
              </section>
            )}

            {activeTab === "music" && (
              <section id="editor-panel-music" role="tabpanel" className="space-y-5">
                <div className="flex items-center gap-4 rounded-3xl bg-editor-soft/60 p-5">
                  <div className="music-disc grid size-16 shrink-0 place-items-center rounded-full text-editor-accent-foreground shadow-md">
                    <Music2 className="size-6" aria-hidden="true" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-editor-accent">
                      Nossa música
                    </span>
                    <h3 className="mt-1 font-display text-xl font-semibold leading-tight">
                      {draft.songTitle}
                    </h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">{draft.songArtist}</p>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  A música abre no YouTube em uma nova aba, para você ouvir enquanto guarda esta
                  carta por perto.
                </p>
                <label className="block text-xs font-bold">
                  Nome da música
                  <input
                    className={fieldClass}
                    value={draft.songTitle}
                    maxLength={120}
                    onChange={(event) => update("songTitle", event.target.value)}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Artista
                  <input
                    className={fieldClass}
                    value={draft.songArtist}
                    maxLength={120}
                    onChange={(event) => update("songArtist", event.target.value)}
                  />
                </label>
                <label className="block text-xs font-bold">
                  Link da música
                  <input
                    type="url"
                    className={fieldClass}
                    value={draft.songUrl}
                    onChange={(event) => update("songUrl", event.target.value)}
                  />
                </label>
                <a
                  href={draft.songUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-bold text-editor-accent underline decoration-editor-accent/30 underline-offset-4"
                >
                  Testar link da música <ExternalLink className="size-3.5" />
                </a>
              </section>
            )}

            {message && (
              <p
                role="alert"
                className="mt-5 rounded-2xl bg-editor-soft px-4 py-3 text-xs font-medium text-editor-accent"
              >
                {message}
              </p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-2 border-t border-editor-border bg-editor px-5 py-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-7">
            <button
              type="button"
              onClick={() => {
                onDraftChange({ ...DEFAULT_LETTER });
                setActiveTab("style");
                setMessage("Modelo original restaurado. Salve para confirmar.");
              }}
              className="mr-auto inline-flex items-center gap-1.5 rounded-xl px-2 py-2 text-[11px] font-semibold text-muted-foreground transition hover:text-editor-accent"
            >
              <RotateCcw className="size-3.5" /> Restaurar
            </button>
            <DialogPrimitive.Close className="hidden rounded-2xl px-4 py-3 text-xs font-semibold text-muted-foreground transition hover:bg-editor-soft sm:block">
              Cancelar
            </DialogPrimitive.Close>
            <button
              type="button"
              onClick={save}
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-editor-accent px-5 py-3 text-xs font-bold text-editor-accent-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-editor-accent-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-editor-accent focus-visible:ring-offset-2"
            >
              <Save className="size-4" /> Salvar carta
            </button>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
