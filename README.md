# Marisa Monte Love Letter

```html

<!DOCTYPE html>

<html lang="pt-BR">

<head>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">

    <title>Para: Vitor ❤️</title>

    <script src="https://cdn.tailwindcss.com"></script>

    <link rel="preconnect" href="https://fonts.googleapis.com">

    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,500;0,600;0,700;1,500;1,600&family=Dancing+Script:wght@600;700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">

    <style>

        :root {

            --font-sans: 'Plus Jakarta Sans', sans-serif;

            --font-serif: 'Cormorant Garamond', serif;

            --font-hand: 'Dancing Script', cursive;

        }



        body {

            font-family: var(--font-sans);

            overflow-x: hidden;

            -webkit-tap-highlight-color: transparent;

            transition: background 0.6s ease, color 0.4s ease;

        }



        /* Estilos de Tipografia da Carta */

        .font-style-hand {

            font-family: var(--font-hand);

            font-size: 1.45rem;

            line-height: 1.65;

        }

        .font-style-serif {

            font-family: var(--font-serif);

            font-size: 1.25rem;

            line-height: 1.75;

        }

        .font-style-sans {

            font-family: var(--font-sans);

            font-size: 1.02rem;

            line-height: 1.75;

        }



        .font-hand { font-family: var(--font-hand); }

        .font-serif-title { font-family: var(--font-serif); }



        /* Temas Visuais ("Modelozinhos") */

        body.theme-hearts {

            background: linear-gradient(135deg, #ffe4e6 0%, #fecdd3 45%, #fbcfe8 100%);

            color: #4c0519;

        }

        body.theme-vintage {

            background: radial-gradient(circle at top, #fdf6e7 0%, #efe1c6 100%);

            color: #422006;

        }

        body.theme-night {

            background: linear-gradient(160deg, #0f172a 0%, #1e1b4b 50%, #3b0764 100%);

            color: #f8fafc;

        }

        body.theme-minimal {

            background: #fffafb;

            color: #3f2e34;

        }



        /* Texturas do Papel da Carta */

        .paper-theme-hearts {

            background: rgba(255, 255, 255, 0.94);

            border: 2px solid #fda4af;

            box-shadow: 0 20px 50px rgba(225, 29, 72, 0.14);

        }

        .paper-theme-vintage {

            background-color: #fffbf2;

            background-image: radial-gradient(#e7d5b8 0.75px, transparent 0.75px);

            background-size: 18px 18px;

            border: 2px solid #d97706;

            box-shadow: 0 20px 50px rgba(120, 53, 15, 0.16);

        }

        .paper-theme-night {

            background: rgba(30, 27, 75, 0.88);

            backdrop-filter: blur(12px);

            border: 1.5px solid rgba(244, 114, 182, 0.45);

            box-shadow: 0 20px 55px rgba(0, 0, 0, 0.5);

            color: #f8fafc;

        }

        .paper-theme-minimal {

            background: #ffffff;

            border: 2px dashed #f9a8d4;

            box-shadow: 0 18px 40px rgba(244, 114, 182, 0.1);

        }



        /* Animação do Envelope */

        .envelope-wrapper {

            perspective: 1200px;

            transition: transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s ease;

        }

        .envelope-wrapper:active {

            transform: scale(0.98);

        }

        .envelope-flap {

            transform-origin: top center;

            transition: transform 0.75s cubic-bezier(0.4, 0, 0.2, 1), z-index 0.2s;

            clip-path: polygon(0 0, 100% 0, 50% 58%);

        }

        .envelope-wrapper.opened .envelope-flap {

            transform: rotateX(180deg);

            z-index: 1;

        }

        .envelope-pocket-left {

            clip-path: polygon(0 0, 52% 52%, 0 100%);

        }

        .envelope-pocket-right {

            clip-path: polygon(100% 0, 48% 52%, 100% 100%);

        }

        .envelope-pocket-bottom {

            clip-path: polygon(0 100%, 50% 46%, 100% 100%);

        }



        /* Selo de Cera Pulsante */

        .wax-seal {

            background: radial-gradient(circle at 30% 30%, #e11d48, #9f1239 75%, #881337);

            box-shadow: 0 8px 22px rgba(159, 18, 57, 0.48), inset 0 2px 4px rgba(255, 255, 255, 0.35);

            animation: pulseSeal 2.4s infinite ease-in-out;

        }

        @keyframes pulseSeal {

            0%, 100% { transform: translate(-50%, -50%) scale(1); }

            50% { transform: translate(-50%, -50%) scale(1.06); }

        }



        /* Transição de Entrada da Carta */

        .letter-stage {

            opacity: 0;

            transform: translateY(28px) scale(0.97);

            pointer-events: none;

            transition: opacity 0.7s ease, transform 0.7s cubic-bezier(0.22, 1, 0.36, 1);

        }

        .letter-stage.visible {

            opacity: 1;

            transform: translateY(0) scale(1);

            pointer-events: auto;

        }



        /* Partículas Flutuantes (Corações / Emojis) */

        .floating-particle {

            position: fixed;

            bottom: -40px;

            user-select: none;

            pointer-events: none;

            z-index: 5;

            animation: floatUp linear forwards;

        }

        @keyframes floatUp {

            0% {

                transform: translateY(0) rotate(0deg) scale(0.85);

                opacity: 0;

            }

            12% {

                opacity: 0.88;

            }

            85% {

                opacity: 0.75;

            }

            100% {

                transform: translateY(-112vh) rotate(25deg) scale(1.1);

                opacity: 0;

            }

        }



        /* Estrelas Cintilantes (Tema Noite) */

        .star-dot {

            position: fixed;

            background: #fff;

            border-radius: 50%;

            pointer-events: none;

            animation: twinkle 3s infinite ease-in-out;

        }

        @keyframes twinkle {

            0%, 100% { opacity: 0.2; transform: scale(0.8); }

            50% { opacity: 0.95; transform: scale(1.2); }

        }



        /* Moldura Polaroid */

        .polaroid-card {

            background: #ffffff;

            padding: 10px 10px 28px 10px;

            border-radius: 6px;

            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.14);

            color: #334155;

            transition: transform 0.3s ease;

        }

        .polaroid-card:nth-child(odd) {

            transform: rotate(-2deg);

        }

        .polaroid-card:nth-child(even) {

            transform: rotate(2deg);

        }

        .polaroid-card:hover {

            transform: rotate(0deg) scale(1.03);

            z-index: 10;

        }



        /* Equalizador de Música */

        .eq-bar {

            transition: height 0.2s ease;

        }

        .playing .eq-bar:nth-child(1) { animation: eqBounce 0.7s infinite alternate; }

        .playing .eq-bar:nth-child(2) { animation: eqBounce 0.5s infinite alternate 0.2s; }

        .playing .eq-bar:nth-child(3) { animation: eqBounce 0.8s infinite alternate 0.1s; }

        @keyframes eqBounce {

            0% { height: 4px; }

            100% { height: 14px; }

        }



        /* Scrollbar suave no modal */

        ::-webkit-scrollbar {

            width: 6px;

        }

        ::-webkit-scrollbar-thumb {

            background: rgba(244, 63, 94, 0.35);

            border-radius: 9999px;

        }

    </style>

</head>

<body class="theme-hearts min-h-screen flex flex-col items-center justify-center relative selection:bg-rose-200 selection:text-rose-900">



    <!-- Camada de Fundo Animado (Corações / Estrelas) -->

    <div id="particlesLayer" class="fixed inset-0 pointer-events-none overflow-hidden z-0"></div>



    <!-- Barra Superior Flutuante -->

    <header class="fixed top-3 left-3 right-3 z-40 flex items-center justify-between gap-2 pointer-events-none">

        <!-- Controle de Música -->

        <button id="musicToggleBtn" type="button" class="pointer-events-auto opacity-0 transition-all duration-500 flex items-center gap-2 bg-white/95 hover:bg-white text-stone-800 px-3.5 py-2 rounded-full shadow-lg border border-rose-200 text-xs font-semibold">

            <div id="eqVisualizer" class="flex items-end gap-0.5 h-3.5">

                <span class="eq-bar w-0.5 h-1.5 bg-rose-600 rounded-full"></span>

                <span class="eq-bar w-0.5 h-3 bg-rose-600 rounded-full"></span>

                <span class="eq-bar w-0.5 h-2 bg-rose-600 rounded-full"></span>

            </div>

            <span id="musicStatusText">Música tocando</span>

        </button>



        <!-- Botão Abrir Editor ("Editar do meu jeito") -->

        <button id="openEditorBtn" type="button" class="pointer-events-auto flex items-center gap-1.5 bg-rose-600 hover:bg-rose-700 active:scale-95 text-white px-4 py-2 rounded-full shadow-lg text-xs font-semibold transition">

            <span>✨ Editar do meu jeito</span>

        </button>

    </header>



    <!-- ESTÁGIO 1: ENVELOPE FECHADO -->

    <main id="envelopeStage" class="w-full max-w-md px-5 py-16 flex flex-col items-center justify-center z-10 transition-all duration-500">

        <p id="envelopeHintTop" class="text-xs uppercase tracking-[0.22em] font-semibold mb-4 opacity-80 text-center">

            Uma carta especial para você

        </p>



        <!-- Envelope Interativo -->

        <div id="envelopeWrapper" class="envelope-wrapper cursor-pointer relative w-full aspect-[1.45/1] max-w-[390px] rounded-2xl shadow-[0_24px_55px_rgba(136,19,55,0.24)] bg-[#f8d7da] border-2 border-rose-300/80 select-none overflow-hidden">

            

            <!-- Interior do Envelope -->

            <div class="absolute inset-0 bg-gradient-to-b from-rose-200 to-rose-100"></div>



            <!-- Papel Espiando -->

            <div class="absolute inset-x-4 top-3 bottom-3 bg-white rounded-xl shadow-sm flex flex-col items-center justify-start pt-4 px-4">

                <span class="text-rose-400 text-lg">❤️</span>

                <div class="w-24 h-1.5 bg-rose-100 rounded-full mt-2"></div>

                <div class="w-32 h-1.5 bg-rose-100 rounded-full mt-1.5"></div>

            </div>



            <!-- Abas Laterais e Inferior -->

            <div class="envelope-pocket-left absolute inset-0 bg-gradient-to-r from-[#f4b8c1] to-[#f8c8cf] z-10"></div>

            <div class="envelope-pocket-right absolute inset-0 bg-gradient-to-l from-[#f4b8c1] to-[#f8c8cf] z-10"></div>

            <div class="envelope-pocket-bottom absolute inset-0 bg-gradient-to-t from-[#eea5b0] via-[#f6bfc7] to-[#fbd3d9] z-20 flex flex-col items-center justify-end pb-5 px-4">

                <span class="text-[11px] uppercase tracking-widest text-rose-900/70 font-semibold">Com amor</span>

                <h1 id="envelopeRecipientDisplay" class="font-hand text-3xl sm:text-4xl text-rose-950 font-bold mt-0.5 text-center">

                    Para: Vitor ❤️

                </h1>

            </div>



            <!-- Aba Superior que Abre -->

            <div class="envelope-flap absolute inset-0 bg-gradient-to-b from-[#e895a2] to-[#f5bcc4] z-30 shadow-md"></div>



            <!-- Selo de Cera Central -->

            <button id="waxSealBtn" type="button" aria-label="Abrir Carta" class="wax-seal absolute top-[46%] left-1/2 z-40 w-22 h-22 sm:w-24 sm:h-24 rounded-full flex flex-col items-center justify-center text-white border-2 border-rose-200/70 p-2">

                <span class="text-2xl leading-none">❤️</span>

                <span class="text-[10px] uppercase tracking-wider font-bold mt-1 text-rose-50">Abrir Carta</span>

            </button>

        </div>



        <p class="text-xs opacity-75 mt-5 text-center">

            Toque no coração para abrir e ouvir a música 🎵

        </p>

    </main>



    <!-- ESTÁGIO 2: CONTEÚDO DA CARTA ABERTA -->

    <section id="letterStage" class="letter-stage hidden w-full max-w-2xl px-4 pt-16 pb-20 z-10">

        <article id="letterPaper" class="paper-theme-hearts rounded-3xl p-6 sm:p-10 relative overflow-hidden transition-all duration-500">

            

            <!-- Enfeite Superior de Emojis/Corações -->

            <div id="letterTopBadges" class="flex items-center justify-center gap-2 text-xl sm:text-2xl mb-4 select-none">

                ❤️ 💕 ✨ 💕 ❤️

            </div>



            <!-- Data e Destinatário -->

            <div class="flex flex-wrap items-center justify-between gap-2 text-xs opacity-75 mb-4 border-b border-current/10 pb-3">

                <span id="letterDateDisplay" class="font-medium">Para sempre nós dois</span>

                <span id="letterRecipientTag" class="font-semibold">Para: Vitor ❤️</span>

            </div>



            <!-- Saudação -->

            <h2 id="letterGreetingDisplay" class="font-hand text-3xl sm:text-4xl font-bold mb-5 text-rose-600">

                Meu amor, Vitor... ❤️

            </h2>



            <!-- Galeria Polaroid Superior (se houver fotos) -->

            <div id="photosGalleryContainer" class="hidden grid grid-cols-1 sm:grid-cols-2 gap-5 my-6"></div>



            <!-- Corpo da Carta -->

            <div id="letterBodyDisplay" class="font-style-serif whitespace-pre-line space-y-4"></div>



            <!-- Assinatura -->

            <div class="mt-8 pt-5 border-t border-current/10 flex flex-col items-end text-right">

                <p id="letterClosingDisplay" class="text-sm opacity-80 italic">Com todo o meu amor,</p>

                <p id="letterSignatureDisplay" class="font-hand text-3xl sm:text-4xl font-bold text-rose-600 mt-1">

                    Gege ❤️

                </p>

                <div id="letterBottomBadges" class="flex items-center gap-1.5 text-lg mt-2 select-none">

                    💖 🫂 💋

                </div>

            </div>



            <!-- Botão para Ouvir a Música Oficial da Marisa Monte no YouTube -->

            <div class="mt-8 pt-5 border-t border-current/10 flex flex-col sm:flex-row items-center justify-between gap-3">

                <a href="https://www.youtube.com/results?search_query=Pelo+Tempo+Que+Durar+Marisa+Monte" target="_blank" rel="noopener noreferrer" class="w-full sm:w-auto flex items-center justify-center gap-2 bg-rose-500/15 hover:bg-rose-500/25 text-current px-4 py-2.5 rounded-2xl text-xs font-semibold transition">

                    <span>🎶</span>

                    <span>Ouvir "Pelo Tempo Que Durar" — Marisa Monte</span>

                </a>



                <button id="replayEnvelopeBtn" type="button" class="text-xs opacity-70 hover:opacity-100 underline py-1">

                    Fechar envelope novamente

                </button>

            </div>

        </article>

    </section>



    <!-- MODAL / PAINEL DE PERSONALIZAÇÃO ("EDITAR DO MEU JEITO") -->

    <div id="editorModal" class="fixed inset-0 z-50 hidden bg-black/60 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4">

        <div class="bg-white text-stone-800 w-full max-w-xl max-h-[92vh] rounded-t-3xl sm:rounded-3xl shadow-2xl flex flex-col overflow-hidden">

            

            <!-- Cabeçalho do Modal -->

            <div class="px-5 py-4 bg-rose-50 border-b border-rose-100 flex items-center justify-between">

                <div>

                    <h3 class="font-bold text-base text-rose-950 flex items-center gap-1.5">

                        <span>🎨</span> Personalizar Carta do Vitor

                    </h3>

                    <p class="text-[11px] text-rose-700">Deixe com a sua cara, fotos e coraçãozinhos</p>

                </div>

                <button id="closeEditorBtn" type="button" class="w-9 h-9 rounded-full bg-white text-stone-600 hover:text-rose-600 flex items-center justify-center shadow-sm font-bold text-lg">

                    ✕

                </button>

            </div>



            <!-- Abas de Navegação Rápida -->

            <div class="flex border-b border-stone-200 bg-stone-50 px-2 pt-2 gap-1 overflow-x-auto text-xs font-semibold">

                <button type="button" data-tab="tab-style" class="editor-tab active px-3.5 py-2.5 rounded-t-xl bg-white text-rose-600 border-t border-x border-stone-200 whitespace-nowrap">

                    💖 Modelinhos & Fundo

                </button>

                <button type="button" data-tab="tab-photos" class="editor-tab px-3.5 py-2.5 rounded-t-xl text-stone-600 hover:text-rose-600 whitespace-nowrap">

                    📸 Nossas Fotos

                </button>

                <button type="button" data-tab="tab-text" class="editor-tab px-3.5 py-2.5 rounded-t-xl text-stone-600 hover:text-rose-600 whitespace-nowrap">

                    ✍️ Texto & Emojis

                </button>

                <button type="button" data-tab="tab-music" class="editor-tab px-3.5 py-2.5 rounded-t-xl text-stone-600 hover:text-rose-600 whitespace-nowrap">

                    🎵 Melodia

                </button>

            </div>



            <!-- Corpo Rolável do Editor -->

            <div class="p-5 overflow-y-auto space-y-5 flex-1">

                

                <!-- ABA 1: MODELINHOS & FUNDO -->

                <div id="tab-style" class="tab-panel space-y-5">

                    <div>

                        <label class="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2.5">

                            Escolha o Modelinho da Carta

                        </label>

                        <div class="grid grid-cols-2 gap-2.5">

                            <button type="button" data-theme="hearts" class="theme-option p-3 rounded-2xl border-2 border-rose-500 bg-rose-50 text-left transition">

                                <div class="text-lg mb-1">💕🌸</div>

                                <div class="font-bold text-xs text-rose-950">Corações Flutuantes</div>

                                <div class="text-[11px] text-rose-700">Rosa romântico com corações</div>

                            </button>



                            <button type="button" data-theme="vintage" class="theme-option p-3 rounded-2xl border-2 border-stone-200 bg-amber-50/60 text-left transition">

                                <div class="text-lg mb-1">📜🥀</div>

                                <div class="font-bold text-xs text-amber-950">Carta Vintage</div>

                                <div class="text-[11px] text-amber-800">Papel antigo e pétalas</div>

                            </button>



                            <button type="button" data-theme="night" class="theme-option p-3 rounded-2xl border-2 border-stone-200 bg-indigo-950 text-white text-left transition">

                                <div class="text-lg mb-1">🌙✨</div>

                                <div class="font-bold text-xs">Noite Estrelada</div>

                                <div class="text-[11px] text-indigo-200">Luar, estrelas e brilho</div>

                            </button>



                            <button type="button" data-theme="minimal" class="theme-option p-3 rounded-2xl border-2 border-stone-200 bg-white text-left transition">

                                <div class="text-lg mb-1">💌🌷</div>

                                <div class="font-bold text-xs text-stone-800">Minimalista Fofo</div>

                                <div class="text-[11px] text-stone-500">Clean com borda tracejada</div>

                            </button>

                        </div>

                    </div>



                    <!-- Corações Flutuantes na Tela -->

                    <div class="bg-rose-50/70 p-3.5 rounded-2xl border border-rose-100 space-y-3">

                        <div class="flex items-center justify-between">

                            <div>

                                <div class="font-bold text-xs text-stone-800">Corações e Emojis Flutuando</div>

                                <div class="text-[11px] text-stone-500">Animação subindo na tela</div>

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://marisa-monte-love-letter.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/8f73d62b-58f8-4206-8dee-2a5a687881df).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
