import { loadEnv, defineConfig } from "vite";
import { nitroV2Plugin } from "@solidjs/vite-plugin-nitro-2";
import { solidStart } from "@solidjs/start/config";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
    const env = loadEnv(mode, process.cwd(), "");
    return {
        plugins: [
            tailwindcss(),
            solidStart({
                middleware: "./src/middleware/index.ts",
            }),
            nitroV2Plugin(),
        ],
        environments: {
            ssr: {
                define: {
                    "process.env.DATABASE_URL": JSON.stringify(env.DATABASE_URL),
                },
            },
        },
    };
});