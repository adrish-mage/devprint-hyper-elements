# DevPrint Elements

DevPrint Elements turns a GitHub profile into a shareable stats card: the same [Hyper Elements](https://github.com/hyper-elements/hyper-elements) component tree renders as an email and a web page (PDF in progress and PNG card done).

![Web page](docs/page.png)

## How Hyper Elements is used

- **One component tree.** `src/components/StatsCard.tsx` is written once from Hyper Elements components (`Column`, `Row`, `Grid`, `Image`, `Text`, `Heading`, `Svg`, `Table`).
- **One theme.** `src/theme.ts` defines the brand once with `defineTheme` (colors, fonts, and the four heatmap levels). Both outputs take it via `theme={theme}`, so they stay on brand without per-format styling.
- **Format-aware rendering.** `src/render.tsx` renders the same card under an `Email` root and a `Page` root. The contribution heatmap is an `Svg` of `Rect`s on the page. `Svg` isn't allowed in email, so the email uses a `Table` of colored cells instead.
- **The feedback loop.** Every build runs `validate()` and `outline()`, and the email is also checked with `@hyper-elements/email-clients` for what Outlook, Gmail and Apple Mail strip or change. Current result: 0 errors, 0 warnings.

## Outputs

| Output | Screenshot |
|---|---|
| Email | ![Email](docs/email.png) |
| PNG card | ![Card](docs/card.png) |

## Run it

```bash
npm install
npm run render
npm run card
```

This reads the committed sample data in `fixtures/stats.json` and writes `out/email.html`, `out/page.html`, and `out/card.png`. No token needed.

`npm run card` fetches the avatar from the network, then writes `out/card.png`.

To use live data for any GitHub user, create a `.env` file in the project root containing `GITHUB_TOKEN=your_token`, then run:

```bash
npx tsx src/dump.ts <github-username>
npm run render
```

## Project layout

- `src/data.ts`: fetches profile, stars, languages and contribution calendar from the GitHub API
- `src/heatmap.ts`: turns the contribution weeks into grid cells
- `src/components/`: `StatsCard`, `Heatmap`
- `src/theme.ts`: the shared theme
- `src/render.tsx`: renders and validates each output

#HyperElementsTemplate