# Pega Vision

Personal website of Per Gammerath – 3D modeling, animation, software, photography, music, games, handicraft and drawings.

Plain HTML, CSS and JavaScript, no build step. Hosted with GitHub Pages at https://gammerath-code.github.io

## Editing content

Everything is edited with **Pages CMS**: go to https://app.pagescms.org, sign in with GitHub and pick this repository.

- **Home page / About page** – texts, tiles, news, pictures
- **Topic pages** – a list of pages. **Add** creates a new page, deleting an entry removes the page.
  A page in `content/topics/NAME.json` is shown at `topic.html?page=NAME`.
- **Site settings** – the menu (which pages, order, names, icons), social links, copyright line.
  A new topic page appears in the menu once you add it here.

Saving updates the live site within a minute or two. The forms are defined in `.pages.yml`.

## Where things are

- `content/` – `home.json`, `about.json`, `site.json`, and `topics/` with one file per topic page
- `images/` – all pictures; `images/icons/` – site logo and program logos
- `index.html`, `about.html`, `topic.html` – page layouts (`topic.html` shows every topic page)
- `3d-modeling.html`, `photography.html` … – old addresses that forward to `topic.html?page=…`
- `css/` – styles (`site.css` shared, `category.css` for topic pages and banners)
- `js/` – scripts (`site.js` header, footer, menu, icons, content loading; `category.js` topic page template)

In text fields, `**double stars**` make words bold and new lines are kept.

## Testing on your own computer

The pages read their content from the `content/` files, which browsers only allow through a web server.
Double-clicking `index.html` shows the layout but not the content. Instead, either:

- open the folder in VS Code and use the **Live Server** extension, or
- run `python -m http.server` in the folder and open http://localhost:8000
