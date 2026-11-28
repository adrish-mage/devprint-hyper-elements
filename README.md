# DevPrint Elements

DevPrint Elements turns a GitHub profile into a shareable stats card: [Hyper Elements](https://github.com/hyper-elements/hyper-elements) renders the profile as an email, web page, PDF, and PNG card.

![Web page](docs/page.png)

## How Hyper Elements is used

- **One component tree.** `src/components/StatsCard.tsx` is written once from Hyper Elements components (`Column`, `Row`, `Grid`, `Image`, `Text`, `Heading`, `Svg`, `Table`).
- **One theme.** `src/theme.ts` defines the brand once with `defineTheme` (colors, fonts, and the four heatmap levels). Both outputs take it via `theme={theme}`, so they stay on brand without per-format styling.
- **Format-aware rendering.** `src/render.tsx` renders the same card under an `Email` root and a `Page` root. The contribution heatmap is an `Svg` of `Rect`s on the page. `Svg` isn't allowed in email, so the email uses a `Table` of colored cells instead.
- **The feedback loop.** Every build runs `validate()` and `outline()`, and the email is also checked with `@hyper-elements/email-clients` for what Outlook, Gmail and Apple Mail strip or change. Current result: 0 errors, 0 warnings.

## Outputs

The shareable cards include Stars, Repos, Followers, Following, Forks, top languages, and a 44-week contribution heatmap.

| Output | Screenshot |
|---|---|
| Email | ![Email](docs/email.png) |
| PNG card | ![Card](docs/card.png) |
| PDF | [Download the profile PDF](docs/profile.pdf) |

## Run it

```bash
npm install
npm run render
npm run card
npm run pdf
```

These commands read the committed sample data in `fixtures/stats.json` and write `out/email.html`, `out/page.html`, `out/card.png`, and `out/profile.pdf`. No GitHub token is needed.

`npm run card` and `npm run pdf` fetch the avatar from the network before rendering their image outputs.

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
- `src/card.tsx` and `src/pdf.tsx`: render the PNG card and PDF

#HyperElementsTemplate