import { createFileRoute, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  beforeLoad: () => {
    throw redirect({ to: "/cases" });
  },
  head: () => ({
    meta: [
      { title: "Cases | Respira Comunicação" },
      { name: "description", content: "Casos de sucesso da Respira Comunicação." },
      { property: "og:title", content: "Cases | Respira Comunicação" },
      { property: "og:description", content: "Casos de sucesso da Respira Comunicação." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
});
