import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Un fichier .md par projet, ses images dans un dossier du même nom à côté
const section = (dossier: string) =>
  defineCollection({
    loader: glob({ base: `./src/content/${dossier}`, pattern: '*.md' }),
    schema: ({ image }) =>
      z.object({
        titre: z.string(),
        date: z.coerce.date().optional(),
        couverture: image(),
        // si présent, la carte pointe vers ce lien au lieu d'une page projet
        lien: z.string().optional(),
      }),
  });

export const collections = {
  archi: section('archi'),
  projets: section('projets'),
  perso: section('perso'),
};
