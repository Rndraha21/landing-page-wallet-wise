import { defineConfig } from "vite";
import tailwind from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { copyFileSync } from "node:fs";
const here = (path) =>
  fileURLToPath(new URL(path, import.meta.url)).replaceAll("\\", "/");
const source = here("../../WalletWise/src/");

// Build a self-contained browser edition. Transform only the in-memory module graph.
export default defineConfig({
  root: here("./"),
  base: "./",
  publicDir: false,
  oxc: { jsx: { runtime: "automatic" } },
  resolve: {
    alias: { "@app": source.slice(0, -1), "@demo": here(".").slice(0, -1) },
    dedupe: [
      "react",
      "react-dom",
      "react-router-dom",
      "lucide-react",
      "@heroicons/react",
    ],
  },
  build: { outDir: here("../public/demo"), emptyOutDir: true },
  plugins: [
    {
      name: "walletwise-browser",
      enforce: "pre",
      transform(code, id) {
        if (!id.startsWith(source)) return;
        const file = id.slice(source.length);
        if (file === "utils/exportTransactionsPdf.ts")
          return `import {offer} from '@demo/offers';export async function exportTransactionsToPdf({wallet}){offer(wallet?'statement':'pdf')}`;
        if (file === "section/addTransaction/ScanReceipt.tsx")
          return `export {ScanReceipt} from '@demo/offers'`;
        if (file === "db/core.ts")
          return `export async function getDb(){return null} export function runTx(){throw Error('SQLite unavailable')}`;
        if (file === "pages/SettingsPage.tsx") {
          const marker =
            '<h3 className="text-sm font-semibold text-neutral-dark">Tema</h3>';
          const button = code.lastIndexOf("<button", code.indexOf(marker));
          if (button < 0) throw Error("Check SettingsPage integration");
          code =
            `import {WidgetButton} from '@demo/offers';\n` +
            code.slice(0, button) +
            "<WidgetButton/>" +
            code.slice(button);
        }
        if (code.includes("localStorage."))
          code =
            `import {storage as demoStorage} from '@demo/data';\n` +
            code.replaceAll("localStorage.", "demoStorage.");
        return code;
      },
      closeBundle() {
        for (const name of ["icon.png", "default-avatar.avif"])
          copyFileSync(
            here("../../WalletWise/public/" + name),
            here("../public/demo/" + name),
          );
      },
    },
    tailwind(),
  ],
});
