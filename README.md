# marcfusch.com

Site personnel construit avec [Astro](https://astro.build) et [Bun](https://bun.sh), publié sur GitHub Pages à chaque push sur `main`. Le site généré est du HTML et du CSS statiques, le seul JavaScript sert à agrandir les photos des pages projet.

## Commandes

```sh
bun install        # une fois après un clone
bun run dev        # aperçu en direct sur http://localhost:4321
bun run build      # génère le site dans dist/
bun run preview    # sert dist/ en local (arrêt avec bunx astro preview stop)
```

## Organisation

```
src/
  content/             un dossier par section de l'accueil
    archi/             atrium.md, et ses images dans atrium/
    projets/
    perso/
  pages/               accueil, CV, à propos, 404, et [section]/[id].astro pour les pages projet
  layouts/Base.astro   en-tête, menu et pied de page communs
  components/          carte de l'accueil, liens de contact
  assets/              logos du CV, police Google Sans (latin) et icônes
  styles/global.css    tout le style, dont le fond animé
  sections.ts          titres et ordre des sections de l'accueil
  content.config.ts    champs acceptés dans l'en-tête des fichiers .md
public/                fichiers servis tels quels (STL dans projets/stl/, vidéo, favicon)
```

## Ajout d'un projet

Créer `src/content/projets/mon-projet.md` et mettre ses images dans `src/content/projets/mon-projet/` :

```md
---
titre: Mon projet
date: 2026-12-13
couverture: ./mon-projet/couverture.jpg
---

Texte du projet, en Markdown.

![Description de la photo](./mon-projet/1.jpg)
![Description de la photo](./mon-projet/2.jpg)
```

La carte apparaît sur l'accueil (triée par date) et la page est publiée sur `/projets/mon-projet`. Des images sur des lignes qui se suivent forment une grille, une image seule dans son paragraphe prend toute la largeur. Avec un champ `lien:` dans l'en-tête, la carte pointe vers ce lien et aucune page n'est générée (c'est le cas des fichiers STL et des projets perso).

Astro convertit les images en WebP à plusieurs tailles au build. Les fichiers déposés dans le dépôt restent par contre publics tels quels, avec leurs métadonnées (position GPS des photos de téléphone). Avant de les ajouter, autant les nettoyer et les réduire :

```sh
magick photo.jpg -auto-orient -strip -resize '2048x2048>' -quality 82 photo.jpg
```

Pour une nouvelle section, ajouter une ligne dans `src/sections.ts` et une dans `src/content.config.ts`, puis créer le dossier.

## Mise en ligne

Le workflow `.github/workflows/deploy.yml` contrôle les types (`astro check`), construit le site, valide le HTML généré, puis le publie sur GitHub Pages à chaque push sur `main` (on peut aussi le lancer à la main depuis l'onglet Actions). Si une étape échoue, rien n'est mis en ligne. Sur une pull request, il fait les mêmes vérifications sans publier.

Pour valider le HTML en local après un build :

```sh
bunx html-validate@11 'dist/**/*.html'
```
