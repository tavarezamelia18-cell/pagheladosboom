import tailwindcss from '@tailwindcss/vite';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      tailwindcss(),
      {
        name: 'copy-static-img-folder',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const imgDir = path.resolve(__dirname, 'img');
          const distImgDir = path.resolve(distDir, 'img');
          if (fs.existsSync(distDir) && fs.existsSync(imgDir)) {
            fs.cpSync(imgDir, distImgDir, {recursive: true, force: true});
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          nosotros: path.resolve(__dirname, 'html/nosotros.html'),
          catalogo: path.resolve(__dirname, 'html/catalogo.html'),
          clubBon: path.resolve(__dirname, 'html/club-bon.html'),
          contacto: path.resolve(__dirname, 'html/contacto.html'),
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
