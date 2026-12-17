import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'downloads-mime-and-attachment',
        configureServer(server) {
          server.middlewares.use('/downloads', (req, res, next) => {
            if (!req.url) return next();
            const parsed = new URL(req.url, 'http://localhost');
            const cleanName = path.basename(decodeURIComponent(parsed.pathname));
            const filePath = path.resolve(__dirname, 'public', 'downloads', cleanName);
            if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) {
              return next();
            }
            const stat = fs.statSync(filePath);
            const ext = path.extname(cleanName).toLowerCase();
            if (ext === '.pdf') {
              res.setHeader('Content-Type', 'application/pdf');
            } else if (ext === '.pptx') {
              res.setHeader(
                'Content-Type',
                'application/vnd.openxmlformats-officedocument.presentationml.presentation',
              );
            } else if (ext === '.zip') {
              res.setHeader('Content-Type', 'application/zip');
            } else {
              res.setHeader('Content-Type', 'application/octet-stream');
            }
            res.setHeader('Content-Length', String(stat.size));
            res.setHeader('Cache-Control', 'no-store');
            if (
              parsed.searchParams.get('download') === '1' ||
              ext === '.pptx' ||
              ext === '.zip'
            ) {
              res.setHeader(
                'Content-Disposition',
                `attachment; filename="${cleanName}"`,
              );
            }
            const stream = fs.createReadStream(filePath);
            stream.pipe(res);
          });
        },
      },
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
