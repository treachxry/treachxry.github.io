import {defineConfig} from "vite";
import {fileURLToPath} from "node:url";
import {imagetools} from "vite-imagetools";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({mode}) => {
    const isDev: boolean = mode === 'development';

    const appSettings: AppSettings = {
        isDebug: isDev,
        apiUrl: isDev ? 'http://localhost:8787' : 'https://profile.treachery.workers.dev'
    };

    return {
        base: '/',
        resolve: {
            alias: {
                '@': fileURLToPath(new URL('./src', import.meta.url))
            }
        },
        plugins: [
            vue(),
            tailwindcss(),
            imagetools({
                removeMetadata: true,
                include: /^[^?]+\.(jpeg|jpg|png|webp)(\?.*)?$/,
                defaultDirectives: () => new URLSearchParams('format=webp&quality=90')
            })
        ],
        build: {
            rolldownOptions: {
                output: {
                    sanitizeFileName: name => name.replace(/\s+/g, '-').replace(/[^a-zA-Z0-9_.-]/g, '')
                }
            }
        },
        define: {
            __APP_SETTINGS__: JSON.stringify(appSettings)
        }
    }
})
