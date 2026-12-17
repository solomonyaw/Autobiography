import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      {
        name: 'copy-static-site-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) return;
          const distDir = path.resolve(__dirname, 'dist');
          const folders = ['css', 'js', 'assets'];
          for (const folder of folders) {
            const src = path.resolve(__dirname, folder);
            const dest = path.resolve(distDir, folder);
            if (fs.existsSync(distDir) && fs.existsSync(src)) {
              fs.cpSync(src, dest, {recursive: true, force: true});
            }
          }
        },
      },
    ],
    build: {
      rollupOptions: {
        input: {
          main: path.resolve(__dirname, 'index.html'),
          about: path.resolve(__dirname, 'about.html'),
          biography: path.resolve(__dirname, 'biography.html'),
          projects: path.resolve(__dirname, 'projects.html'),
          books: path.resolve(__dirname, 'books.html'),
          contact: path.resolve(__dirname, 'contact.html'),
          chapter01: path.resolve(__dirname, 'chapters/chapter-01.html'),
          chapter02: path.resolve(__dirname, 'chapters/chapter-02.html'),
          chapter03: path.resolve(__dirname, 'chapters/chapter-03.html'),
        },
      },
    },
    server: {
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
