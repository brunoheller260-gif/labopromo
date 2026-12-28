# LaboPromo

Plateforme gratuite de projets et d'entraide pour les étudiants en informatique (L1/L2) : projets, Crash-Test éthique, cours et révisions, modèles, Salon, groupes, chat privé, agenda et notifications.

- Site en ligne : https://brunoheller260-gif.github.io/labopromo/
- Application 100 % côté navigateur : les comptes et les contenus restent dans le navigateur de l'appareil de l'utilisateur. Les projets, messages et étudiants déjà présents sont des exemples de démonstration communs à tous.
- Éditeur : particulier non professionnel établi en France (mentions légales anonymes conformes à la LCEN, identité et coordonnées transmises aux hébergeurs).
- Hébergement : GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis ; bureau UE : GitHub B.V., Prins Bernhardplein 200, 1097JB Amsterdam, Pays-Bas ; privacy@github.com). Adresse de secours : Freebuff (Freebuff, Inc. / Cloudflare).

## Comment le site est publié

Le site est une page statique unique (`index.html`), accompagnée de `sw.js` (mode hors ligne), du manifeste, des icônes, de `llms.txt`, `robots.txt`, `sitemap.xml`, d'une capture de l'accueil (`apercu-accueil.webp`) et de la vidéo. Tous ces fichiers sont dans le dossier `site/` de ce dépôt.

Le workflow `.github/workflows/pages.yml` publie le dossier `site/` tel quel avec GitHub Pages, à chaque modification dans `site/` sur `main` ou à la demande (onglet Actions → « Publier LaboPromo » → Run workflow). Il remplace seulement l'adresse de référence `https://labopromo.freebuff.page/` par `https://brunoheller260-gif.github.io/labopromo/` dans `index.html`, `llms.txt`, `robots.txt` et `sitemap.xml` au moment de la publication. Rien n'est téléchargé depuis un autre site.

Pour modifier le site : changer les fichiers dans `site/`, puis les enregistrer sur `main`. La publication se lance ensuite toute seule.

Mentions légales, politique de confidentialité, politique de cookies et CGU : accessibles depuis le pied de page du site.
