import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    envPrefix: ['VITE_', 'FORUM'],
    server: {
        proxy: {
            '/api': {
                // The backend URL from the curl command
                target: 'https://ss-quiz-platform-backend-8f9b2c83591e.herokuapp.com',
                changeOrigin: true,
                secure: false,
            }
        }
    }
})