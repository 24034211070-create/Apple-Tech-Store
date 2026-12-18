import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [react()],
    build: {
        // Route-level lazy() calls become their own chunks automatically;
        // this just keeps vendor code (react, gsap, router) in a separate
        // cacheable chunk from app code.
        rollupOptions: {
            output: {
                manualChunks: {
                    vendor: ['react', 'react-dom', 'react-router-dom'],
                    gsap: ['gsap'],
                },
            },
        },
    },
});
