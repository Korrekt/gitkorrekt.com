# gitkorrekt.com

> **Under development. Do not use in production.**
> The backend storage format is not stable yet: an upgrade may not read what an
> earlier build wrote. Develop with Korrekt; do not deploy it.

The landing page for [Korrekt](https://gitkorrekt.com), a self-hosted Git forge
that speaks GitHub Enterprise Server.

Static HTML, CSS and JavaScript. No build step, no runtime dependencies, no
binary assets.

## Preview

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>. Opening `index.html` from disk also works.

## Design

`framework.css`, `framework.js` and `icons.js` are vendored unchanged from
`korrekt/docs/contributor/design/` in the main repository. They are the visual
contract: tokens, masthead, cards, lists, states and icons.

`landing.css` and `landing.js` add only what the landing page needs — hero,
feature grid, command block and footer — and name no colour, radius or shadow
the framework does not already carry. When the framework changes, copy the three
files again rather than editing them here.

`favicon.svg` is the product's brand mark.

## Deploy

GitHub Pages serves the repository root. `CNAME` binds the site to
`gitkorrekt.com`.

## License

MIT. See [LICENSE](LICENSE). Lucide ships under the ISC licence; its notice is
in [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt).
