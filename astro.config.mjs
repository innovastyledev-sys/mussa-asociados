import { defineConfig, fontProviders } from "astro/config";

export default defineConfig({
  // En la computadora el sitio se ve siempre en http://127.0.0.1:5510
  server: { host: "127.0.0.1", port: 5510 },
  devToolbar: { enabled: false },
  fonts: [
    {
      provider: fontProviders.local(),
      name: "Cormorant",
      cssVariable: "--fuente-titulos",
      fallbacks: ["Georgia", "serif"],
      options: {
        variants: [{ src: ["./src/assets/fuentes/cormorant-500.woff2"], weight: 500, style: "normal" }],
      },
    },
    {
      provider: fontProviders.local(),
      name: "Montserrat",
      cssVariable: "--fuente-textos",
      fallbacks: ["Segoe UI", "sans-serif"],
      options: {
        variants: [
          { src: ["./src/assets/fuentes/montserrat-variable.woff2"], weight: "400 600", style: "normal" },
        ],
      },
    },
  ],
});
