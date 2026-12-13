import { mkdirSync, writeFileSync } from "node:fs";
import { basename, dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { readUpdateManifest } from "./scripts/update-manifest.ts";

const rootDir = fileURLToPath(new URL(".", import.meta.url));

// latest.json di public/ hanya menyimpan catatan rilis. Versi, nama file, dan
// ukuran byte diambil dari APK terbaru di public/download, jadi tidak ada angka
// yang perlu diperbarui manual saat merilis versi baru.
const updateManifest = readUpdateManifest(rootDir);
const apkFilename = basename(updateManifest.apkUrl);
const apkFileSizeBytes = updateManifest.sizeBytes ?? 0;

// Manifest yang dikirim ke aplikasi harus berisi nilai hasil hitung di atas,
// bukan isi mentah public/updates/latest.json.
function updateManifestPlugin(): Plugin {
  return {
    name: "walletwise:update-manifest",
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.url?.split("?")[0] !== "/updates/latest.json") {
          next();
          return;
        }

        res.setHeader("Content-Type", "application/json; charset=utf-8");
        res.setHeader("Cache-Control", "no-store");
        res.end(`${JSON.stringify(readUpdateManifest(rootDir), null, 2)}\n`);
      });
    },
    closeBundle() {
      const target = join(rootDir, "dist", "updates", "latest.json");
      mkdirSync(dirname(target), { recursive: true });
      writeFileSync(
        target,
        `${JSON.stringify(readUpdateManifest(rootDir), null, 2)}\n`,
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), updateManifestPlugin()],
  define: {
    __APK_FILENAME__: JSON.stringify(apkFilename),
    __APK_VERSION__: JSON.stringify(updateManifest.version),
    __APK_FILE_SIZE_BYTES__: JSON.stringify(apkFileSizeBytes),
  },
});
