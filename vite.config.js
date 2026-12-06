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
                    const normalizedId = id.replace(/\\/g, '/');
                    if (!normalizedId.includes('/node_modules/')) return;

                    const pkg = normalizedId.split('/node_modules/').pop();
                    const pkgName = pkg.startsWith('@')
                        ? pkg.split('/').slice(0, 2).join('/')
                        : pkg.split('/')[0];

                    if (['react', 'react-dom', 'scheduler', 'react-router', 'react-router-dom', 'zustand', 'use-sync-external-store'].includes(pkgName)) {
                        return 'vendor-react';
                    }
                    if (['katex', 'react-katex', 'remark-math', 'rehype-katex', 'react-markdown'].includes(pkgName)) {
                        return 'vendor-math';
                    }
                    if (pkgName === 'lucide-react' || pkgName === 'react-icons' || pkgName.startsWith('@fortawesome/')) {
                        return 'vendor-icons';
                    }
                    if (pkgName === 'lottie-web') {
                        return 'vendor-lottie';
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

