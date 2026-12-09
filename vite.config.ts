import { statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

const apkFileSizeBytes = statSync(
  fileURLToPath(
    new URL("./public/download/wallet-wise-v2.0.4.apk", import.meta.url),
  ),
).size;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  define: {
    __APK_FILE_SIZE_BYTES__: JSON.stringify(apkFileSizeBytes),
  },
});
