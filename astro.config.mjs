import { defineConfig, fontProviders } from 'astro/config';
import { satteri } from '@astrojs/markdown-satteri';

// Une image seule prend toute la largeur du contenu, plusieurs images d'un même paragraphe se partagent la ligne
const tailleImages = {
  name: 'taille-images',
  element: {
    filter: ['img'],
    visit(img, ctx) {
      const groupee = (ctx.parent(img)?.children ?? []).filter((n) => n.type !== 'text').length > 1;
      ctx.setProperty(img, 'sizes', groupee ? '(min-width: 1040px) 480px, (min-width: 640px) 50vw, calc(100vw - 74px)' : '(min-width: 1040px) 976px, calc(100vw - 74px)');
    },
  },
};

export default defineConfig({
  site: 'https://marcfusch.com',
  // garde les anciennes adresses (/cv.html, /projets/g502.html)
  build: { format: 'file', inlineStylesheets: 'always' },
  image: {
    layout: 'constrained',
    responsiveStyles: true,
    breakpoints: [480, 640, 960, 1440, 2048],
  },
  markdown: { processor: satteri({ hastPlugins: [tailleImages] }) },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Google Sans',
      options: { variants: [{ src: ['./src/assets/fonts/google-sans-latin.woff2'], weight: '400 700', style: 'normal' }] },
      cssVariable: '--police',
      fallbacks: ['sans-serif'],
    },
  ],
});
