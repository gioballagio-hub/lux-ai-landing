import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath } from 'node:url';

const qui = (f: string) => fileURLToPath(new URL(f, import.meta.url));

export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  server: { port: 3000 },
  build: {
    outDir: isSsrBuild ? 'dist-ssr' : 'dist',
    // Due pagine: la home e il caso del portale
    rollupOptions: isSsrBuild ? {} : {
      input: {
        home: qui('./index.html'),
        caso: qui('./caso-portale/index.html'),
        privacy: qui('./privacy/index.html'),
        nontrovata: qui('./404.html'),
      },
    },
  },
}));
