# Pega Vision

Personal website of Per Gammerath – 3D modeling, animation, software, photography, music, games, handicraft and drawings.

Plain HTML, CSS and JavaScript, no build step. Hosted with GitHub Pages.

## Where things are

- `index.html`, `about.html` and one `.html` file per topic page
- `css/` – styles (`site.css` shared, `category.css` for the topic pages and banners)
- `js/` – scripts (`site.js` header, footer, menu, icons; `category.js` topic page template)
- `images/icons/` – site logo and program logos
- `images/<page>/` – banner and pictures for each page

## Editing a topic page

Open its `.html` file and change the `window.PAGE = { … }` block: title, intro, projects, tools.
All options are explained at the top of `js/category.js`.

## Testing on your own computer

Double-click `index.html`.
