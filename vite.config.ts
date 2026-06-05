// Temporarily using Lovable config until we can properly configure TanStack Start
// This makes the migration work while we figure out the proper Vite + Nitro setup
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  tanstackStart: {
    server: { entry: "server" },
  },
});
