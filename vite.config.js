import { defineConfig } from 'vite';

export default defineConfig({
    publicDir: false,
    build: {
        outDir: 'public/build',
        rollupOptions: {
            input: ['resources/js/app.js', 'resources/sass/app.scss'],
        },
    },
});
