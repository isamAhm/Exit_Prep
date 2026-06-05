import { defineNitroConfig } from "nitro/config";

export default defineNitroConfig({
    srcDir: "src",
    preset: "vercel",
    serveStatic: true,
    output: {
        dir: ".output",
        serverDir: ".output/server",
        publicDir: ".output/public",
    },
    routeRules: {
        "/**": {
            headers: {
                "X-Frame-Options": "DENY",
                "X-Content-Type-Options": "nosniff",
                "Referrer-Policy": "strict-origin-when-cross-origin",
            }
        },
    },
    compatibilityDate: "2024-01-01",
});
