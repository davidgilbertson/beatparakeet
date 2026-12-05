import { readFileSync } from "node:fs";
import { join } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ command, isPreview }) => {
  const certDir =
    command === "serve" && isPreview === false
      ? join(process.env.LOCALAPPDATA, "dev-certs")
      : undefined;

  return {
    plugins: [react()],
    define: {
      __BUILD_TIME__: JSON.stringify(new Date().toISOString()),
    },
    server: {
      host: true,
      port: 8081,
      strictPort: true,
      https: certDir && {
        cert: readFileSync(join(certDir, "dev-server.pem")),
        key: readFileSync(join(certDir, "dev-server-key.pem")),
      },
    },
    preview: {
      port: 8081,
      strictPort: true,
    },
  };
});
