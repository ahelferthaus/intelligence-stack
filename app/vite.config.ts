import path from "path"
import react from "@vitejs/plugin-react"
import { defineConfig } from "vite"
import type { Plugin } from "vite"
import { inspectAttr } from 'plugin-inspect-react-code'

// Strips OneDrive/SharePoint "mso" document-tracking metadata that gets
// auto-injected into index.html inside the synced folder, so it never
// leaks an internal SharePoint URL / DocId into the built output.
const stripOfficeMetadata: Plugin = {
  name: "strip-office-metadata",
  transformIndexHtml(html) {
    return html
      .replace(/<!--\[if gte mso[\s\S]*?<!\[endif\]-->/gi, "")
      .replace(/ xmlns:mso="[^"]*"/gi, "")
      .replace(/ xmlns:msdt="[^"]*"/gi, "")
  },
}

// https://vite.dev/config/
export default defineConfig({
  base: process.env.GITHUB_PAGES === 'true' ? '/intelligence-stack/' : './',
  plugins: [stripOfficeMetadata, inspectAttr(), react()],
  server: {
    port: 3000,
  },
  preview: {
    // Allow access via LAN IP / hostname (e.g. viewing from a phone on the same Wi-Fi).
    allowedHosts: true,
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
