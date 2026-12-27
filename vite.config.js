import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { VitePWA } from "vite-plugin-pwa";

// Auto-resolve base path for GitHub Pages (e.g. /PO_Tech/) while keeping "/" for local dev
const repoName = process.env.GITHUB_REPOSITORY
  ? process.env.GITHUB_REPOSITORY.split("/")[1]
  : null;
const base = process.env.VITE_BASE_PATH || (repoName ? `/${repoName}/` : "/");

export default defineConfig({
  base,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: [
        "icons/favicon.svg",
        "icons/apple-touch-icon.png",
        "icons/pwa-192x192.png",
        "icons/pwa-512x512.png",
        "icons/maskable-512x512.png"
      ],
      manifest: {
        id: base,
        name: "BankTech PO Academy",
        short_name: "BankTech PO",
        description:
          "Lộ trình học thực chiến Technical PO Ngân hàng: API, Postman, BFF, MCS, BPM, T24, Thẻ & AI",
        theme_color: "#0b1120",
        background_color: "#080d1a",
        display: "standalone",
        orientation: "portrait-primary",
        scope: base,
        start_url: base,
        lang: "vi",
        categories: ["education", "finance", "productivity"],
        icons: [
          {
            src: "icons/pwa-192x192.png",
            sizes: "192x192",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "icons/pwa-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "any"
          },
          {
            src: "icons/maskable-512x512.png",
            sizes: "512x512",
            type: "image/png",
            purpose: "maskable"
          }
        ]
      },
      workbox: {
        globPatterns: ["**/*.{js,css,html,svg,png,ico,woff2}"],
        cleanupOutdatedCaches: true,
        clientsClaim: true,
        skipWaiting: true
      },
      devOptions: {
        enabled: true
      }
    })
  ]
});
