# DevPrint Elements

DevPrint Elements turns a GitHub profile into a shareable stats card: [Hyper Elements](https://github.com/hyper-elements/hyper-elements) renders the profile as an email, web page, PDF, and PNG card.

![Web page](docs/page.png)

## Use cases

- **Weekly digest email:** send a developer their GitHub snapshot (stars, repos, top languages, contribution heatmap) as an email that holds up in Outlook, Gmail and Apple Mail.
- **Profile page:** publish the same card as a responsive web page.
- **Social card:** a 1200x630 PNG for link previews and profile banners.
- **One-pager:** a printable PDF for applications and portfolios.

One data function feeds all four, so the numbers can never disagree between formats.

## How Hyper Elements is used

- **One component tree.** `src/components/StatsCard.tsx` is written once from Hyper Elements components (`Column`, `Row`, `Grid`, `Image`, `Text`, `Heading`, `Span`, `Svg`, `Table`) and rendered under both an `Email` root and a `Page` root.
- **One theme.** `src/theme.ts` defines the brand once with `defineTheme` (colors, fonts, and the four heatmap levels). Every output takes it via `theme={theme}`, so they stay on brand without per-format styling.
- **Format-aware design.** The contribution heatmap is an `Svg` of `Rect`s on the page, card and PDF. `Svg` isn't allowed in email, so the email uses a `Table` of colored cells instead. The email also uses block characters for the language bars, which render the same in every client.
- **Images.** `src/card.tsx` renders a `Canvas` to a 1200x630 PNG with `renderImage`. Nothing is fetched by the renderer, so the script passes in the Inter font files (from `@fontsource/inter`) and the avatar bytes.
- **PDF.** `src/pdf.tsx` renders a `Document` to a PDF with `renderPdf`.
- **The feedback loop.** Every build runs `validate()` and `outline()`, and the email is also checked with `@hyper-elements/email-clients` for what Outlook, Gmail and Apple Mail strip or change, then previewed per client with the CLI. Current result: 0 errors, 0 warnings.

## Outputs

| Output   | Screenshot |
|----------|------------|
| Email    | ![Email](docs/email.png) |
| PNG card | ![Card](docs/card.png) |
| PDF      | [Download the profile PDF](docs/profile.pdf) |
| Email in classic Outlook | ![Outlook](docs/outlook.png) |
| Email in Gmail | ![Gmail](docs/gmail.png) |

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
- `src/components/`: `StatsCard`, `Heatmap`, `ShareCard`
- `src/theme.ts`: the shared theme
- `src/render.tsx`: renders and validates the email and the web page
- `src/card.tsx` and `src/pdf.tsx`: render the PNG card and the PDF

#HyperElementsTemplate