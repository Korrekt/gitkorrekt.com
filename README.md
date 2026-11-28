# gitkorrekt.com

> **Under development. Do not use in production.**
> The backend storage format is not stable yet: an upgrade may not read what an
> earlier build wrote. Development welcome, but do not deploy it.

The landing page for [Korrekt](https://gitkorrekt.com), an independent self-hosted
Git forge with a GitHub Enterprise-compatible API surface.

Static HTML, CSS and JavaScript. No build step and no runtime dependencies; the
only binaries are the screenshots.

## Preview

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>. Opening `index.html` from disk also works.

## Design

`framework.css`, `framework.js` and `icons.js` are vendored unchanged from
`korrekt/docs/contributor/design/` in the main repository. They are the visual
contract: tokens, masthead, cards, lists, states and icons.

`landing.css` and `landing.js` add only what the landing page needs — full-bleed
bands, the two-column hero, grids, the command block and the footer — and name no
colour, radius or shadow the framework does not already carry. When the
framework changes, copy the three files again rather than editing them here.

`favicon.svg` is the product's brand mark.

## Screenshots

`screenshots/` holds real captures of the demo repository `octocat/enroute-041`
in the development stack, in light and dusk. The issue console is captured at
1440×900 and cropped to the 1359px console, showing the left filter rail, the
issue list and the right detail sidebar; the file console is 1024×768. The page
swaps the pair when the theme changes.

Regenerate the data with `scripts/seed-demo.ts` in the product repository, then
capture the issue console at `/octocat/enroute-041/issues?selected=49` and
`compose.yaml` at `/octocat/enroute-041/blob/main/compose.yaml`.

## Deploy

GitHub Pages serves the repository root (`main`, `/`) with `.nojekyll`; the
custom domain is `gitkorrekt.com` and `CNAME` binds it.

At the DNS provider, replace the parking records with GitHub Pages:

| Type  | Name  | Value                    |
| ----- | ----- | ------------------------ |
| A     | `@`   | `185.199.108.153`        |
| A     | `@`   | `185.199.109.153`        |
| A     | `@`   | `185.199.110.153`        |
| A     | `@`   | `185.199.111.153`        |
| AAAA  | `@`   | `2606:50c0:8000::153`    |
| AAAA  | `@`   | `2606:50c0:8001::153`    |
| AAAA  | `@`   | `2606:50c0:8002::153`    |
| AAAA  | `@`   | `2606:50c0:8003::153`    |
| CNAME | `www` | `korrekt.github.io`      |

Once the domain resolves to Pages, GitHub issues the certificate for
`gitkorrekt.com` (before that it only has `*.github.io`). Then enable
**Enforce HTTPS** in the repository's Pages settings.

## Trademarks

GitHub is a trademark of GitHub, Inc. Korrekt is independent and is not
affiliated with or endorsed by GitHub.

## License

MIT. See [LICENSE](LICENSE). Lucide ships under the ISC licence; its notice is
in [LUCIDE-LICENSE.txt](LUCIDE-LICENSE.txt).
