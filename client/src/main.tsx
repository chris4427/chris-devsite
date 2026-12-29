import "@fontsource-variable/dm-sans";
import "@fontsource-variable/fraunces";
import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

import App from "./App.tsx";
import "@/styles/globals.css";

const queryClient = new QueryClient({
  defaultOptions: { queries: { staleTime: 60000 } },
});
const router = createBrowserRouter([{ path: "*", element: <App /> }]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </React.StrictMode>,
);

// Keep analytics out of local previews and off the initial render path.
if (
  import.meta.env.PROD &&
  !["localhost", "127.0.0.1"].includes(location.hostname)
) {
  window.addEventListener(
    "load",
    () => {
      const tag = document.createElement("script");

      tag.async = true;
      tag.src = "https://www.googletagmanager.com/gtag/js?id=G-9ZDHNPTNQF";
      const queue: unknown[] = [];

      Object.assign(window, { dataLayer: queue });
      function gtag(..._args: unknown[]) {
        queue.push(arguments);
      }
      gtag("js", new Date());
      gtag("config", "G-9ZDHNPTNQF");
      document.head.appendChild(tag);
    },
    { once: true },
  );
}
