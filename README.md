# NullenWorks

[Open the portfolio](https://basicallytrash.github.io/NullenWorks/)

My portfolio brings together desktop and web software, Roblox games and work for gaming communities. The [project gallery](https://basicallytrash.github.io/NullenWorks/#projects) describes my contribution to each one, including the changes I made to WT-Plotter and my QA work on Gamorite.

## Running the site

Open `index.html` locally or serve this directory over HTTP. GitHub Pages serves the static files directly. There is no build step.

- `index.html` contains the descriptions, examples and public links. Each project lists its categories in the space-separated `data-category` attribute.
- `Style.css` controls the layout and theme.
- `projects.js` adds category filters. All entries remain readable with scripting disabled.
- `assets/` holds the original pixel illustrations and the [Geist font licence](assets/Geist-LICENSE.txt). The covers illustrate the projects and do not depict their actual interfaces.

Keep asset paths relative to the site directory so the same files work under `/NullenWorks/`. Private projects use expandable descriptions without repository or download links.
