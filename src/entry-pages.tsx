import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient } from "@tanstack/react-query";
import { RouterProvider, createRouter } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import "./styles.css";

// In static GitHub Pages SPA mode, index.html provides the <html>/<body> shell.
// Disable the TanStack Start SSR shellComponent so <html> is not nested inside #root.
if (routeTree.options && "shellComponent" in routeTree.options) {
  (routeTree.options as { shellComponent?: unknown }).shellComponent = undefined;
}

const queryClient = new QueryClient();
const basepath = import.meta.env.BASE_URL.replace(/\/$/, "") || "/";

const router = createRouter({
  routeTree,
  context: { queryClient },
  basepath,
  scrollRestoration: true,
  defaultPreloadStaleTime: 0,
});

const rootEl = document.getElementById("root");
if (rootEl) {
  createRoot(rootEl).render(
    <StrictMode>
      <RouterProvider router={router} />
    </StrictMode>,
  );
}
