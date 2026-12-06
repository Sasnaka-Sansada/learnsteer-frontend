import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
    build: {
        target: 'es2020',
        cssCodeSplit: true,
        assetsInlineLimit: 4096,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    if (id.includes('node_modules')) {
                        if (id.includes('react') || id.includes('react-dom') || id.includes('react-router-dom') || id.includes('zustand')) {
                            return 'vendor-react';
                        }
                        if (id.includes('katex') || id.includes('remark-math') || id.includes('rehype-katex') || id.includes('react-markdown')) {
                            return 'vendor-math';
                        }
                        if (id.includes('lucide-react') || id.includes('react-icons') || id.includes('@fortawesome')) {
                            return 'vendor-icons';
                        }
                        if (id.includes('lottie-web')) {
                            return 'vendor-lottie';
                        }
                    }
                }
            }
        },
        chunkSizeWarningLimit: 800,
    },
    server: {
        host: true,
        proxy: {
            '/api': {
                target: 'https://ss-quiz-platform-backend-8f9b2c83591e.herokuapp.com',
                changeOrigin: true,
                secure: false,
                headers: {
                    Origin: 'http://localhost:5173',
                },
            }
        }
    }
})

