import { createFileRoute } from "@tanstack/react-router";

import { LoveLetter } from "@/components/love-letter";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Para Vitor, com amor | Uma carta de Gege" },
      {
        name: "description",
        content:
          "Uma carta de amor interativa para Vitor, com fotos, música e palavras escritas pelo coração.",
      },
      { property: "og:title", content: "Para Vitor, com amor" },
      {
        property: "og:description",
        content: "Tem uma carta muito especial esperando por você. Abra devagarinho.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LoveLetter,
});
