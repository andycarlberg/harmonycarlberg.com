// @ts-check

import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, envField } from "astro/config";
import icon from "astro-icon";
import { loadEnv } from "vite";

const env = loadEnv(process.env.NODE_ENV ?? "development", process.cwd(), "");

const VERCEL_ENV = env.VERCEL_ENV;
let siteUrl = "http://localhost:4321"; // Default for local development
const CUSTOM_DOMAIN = "https://www.harmonycarlberg.com";

if (VERCEL_ENV === "production") {
  siteUrl = CUSTOM_DOMAIN;
} else if (VERCEL_ENV === "preview") {
  siteUrl = env.VERCEL_URL ? `https://${env.VERCEL_URL}` : siteUrl;
}

export default defineConfig({
  site: siteUrl,
  integrations: [
    mdx(),
    sitemap(),
    icon({
      include: {
        lucide: [
          "activity",
          "arrow-left",
          "arrow-right",
          "arrow-up",
          "arrow-up-right",
          "award",
          "box",
          "chart-spline",
          "check",
          "chevron-right",
          "clock",
          "code-2",
          "component",
          "external-link",
          "filter",
          "gavel",
          "gauge",
          "heart-pulse",
          "iteration-ccw",
          "layers",
          "lightbulb",
          "mail",
          "map",
          "menu",
          "moon",
          "network",
          "route",
          "rss",
          "search",
          "server",
          "shield-alert",
          "shield-check",
          "sparkles",
          "sun",
          "tags",
          "timer",
          "trending-up",
          "users",
          "x",
          "zap",
        ],
        "simple-icons": ["bluesky", "github", "linkedin", "mastodon"],
      },
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
  output: "server",
  adapter: vercel({
    isr: {
      exclude: ["/api/contact", "/.well-known/webfinger", "/contact"],
    },
  }),
  image: {
    layout: "full-width",
    loading: "lazy",
  },
  security: {
    checkOrigin: false,
  },
  env: {
    schema: {
      MAILJET_API_KEY: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
      MAILJET_SECRET_KEY: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
      TO_EMAIL: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
      FROM_EMAIL: envField.string({
        context: "server",
        access: "secret",
        optional: true,
      }),
      VERCEL_ENV: envField.string({
        context: "server",
        access: "public",
        optional: true,
      }),
    },
  },
});
