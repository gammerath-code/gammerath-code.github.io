# Pega Vision

Personal website of Per Gammerath – 3D modeling, animation, software, photography, music, games, handicraft and drawings.

Plain HTML, CSS and JavaScript, no build step. Hosted with GitHub Pages at https://gammerath-code.github.io

## Editing content

All texts, projects and pictures are edited with **Pages CMS**:

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Pick this repository.
3. Choose a page in the menu, change it and click **Save**. The live site updates a minute or two later.

The forms are defined in `.pages.yml`.

## Where things are

- `content/` – the content of every page, one file per page (`home.json`, `about.json`, `3d-modeling.json` …) plus `site.json` for social links and the copyright line
- `images/icons/` – site logo and program logos
- `images/<page>/` – banner and pictures for each page
- `index.html`, `about.html` and one `.html` file per topic page – page structure only
- `css/` – styles (`site.css` shared, `category.css` for the topic pages and banners)
- `js/` – scripts (`site.js` header, footer, menu, icons, content loading; `category.js` topic page template)

In text fields, `**double stars**` make words bold and new lines are kept.

## Testing on your own computer

The pages read their content from the `content/` files, which browsers only allow through a web server.
Double-clicking `index.html` shows the layout but not the content. Instead, either:

- open the folder in VS Code and use the **Live Server** extension, or
- run `python -m http.server` in the folder and open http://localhost:8000
