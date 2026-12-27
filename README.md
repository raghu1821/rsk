# RSK · Student portfolio

A standalone four-page portfolio for Raghavendra Karakanalli. The site uses HTML, CSS, JavaScript and a local copy of Manrope. No build tools or database are needed.

## Open the site

Open [public/index.html](public/index.html) in a browser. For a local server, open a terminal in this folder and run `python -m http.server 8000 --bind 127.0.0.1 --directory public`. Visit [the local preview](http://127.0.0.1:8000/).

## Rebuild it by hand

1. Create a folder called `public`, then an `assets` folder inside it. Copy the supplied font, licence, monogram and code illustration into `assets`.
2. Start `index.html` with the document type, language, viewport, stylesheet and script. Give the main content the ID `main` so keyboard visitors can skip the navigation.
3. Build the header with a home link, four navigation links, a theme button, an email link and a mobile menu button. Use `aria-current="page"` on just the current link.
4. Build the introduction with a heading, degree, short paragraph, two links and the illustration. Add sections for About me, Technical skills, Selected projects, Education and Contact. Each section pairs a heading with its content.
5. Reuse the header and footer in `resume.html`, `biodata.html` and `projects.html`. Change each page title and move the current-page attribute. Use a description list for each group of personal details.
6. In `projects.html`, write one article per project. Set its `data-topics` to the matching filter names. Put the implementation note inside `details` and the live demo address in the link. The Bus Pass project stays on this page and the résumé.
7. In `style.css`, define the colours at the top. Use a two-column grid on wide screens and stack the text above the illustration on phones. Use the dark theme variables for the alternate palette.
8. In `site.js`, toggle the theme, open and close the mobile menu, copy the email address and show the projects matching the chosen filter. All four pages also work as ordinary links without JavaScript.
9. Test the links and the four project filters. Try the menu at phone width and use Escape to dismiss it. Switch to dark mode and check that the next page keeps the same theme.

## Render

This portfolio is isolated on `codex/rsk-simple`. The earlier site stays on `main`.

[Deploy the standalone version to Render](https://render.com/deploy?repo=https%3A%2F%2Fgithub.com%2Fraghu1821%2Frsk%2Ftree%2Fcodex%2Frsk-simple)

The Render Blueprint in `render.yaml` defines a static site. For manual setup, choose the `raghu1821/rsk` repository and the `codex/rsk-simple` branch. Leave the root directory empty. Use `echo "Static portfolio ready"` for the build command and `public` for the publish directory. Only the contents of `public` belong on the website.

## Design and resources

The layout takes inspiration from [Sidhant Jadhav’s portfolio](https://sidhant-jadhav-portfolio.onrender.com/). The site uses an original SVG illustration, custom HTML and CSS, and Raghavendra’s own projects. The Manrope licence is in [public/assets](public/assets/manrope-LICENSE.txt).
