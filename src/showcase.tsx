import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import {
  Button,
  Column,
  Grid,
  Heading,
  Image,
  Link,
  Page,
  Row,
  Section,
  Text,
  render,
  token,
  validate,
} from "@hyper-elements/react";
import { StatsCard } from "./components/StatsCard.js";
import type { Stats } from "./data.js";
import { theme } from "./theme.js";

const repoUrl = "https://github.com/adrish-mage/devprint-hyper-elements";
const stats: Stats = JSON.parse(await readFile("fixtures/stats.json", "utf-8"));
const cardImage = existsSync("out/card.png")
  ? await readFile("out/card.png")
  : undefined;

if (
  cardImage &&
  (cardImage.length < 24 ||
    cardImage.subarray(0, 8).toString("hex") !== "89504e470d0a1a0a")
) {
  throw new Error("out/card.png is not a valid PNG image.");
}

const cardImageSource = cardImage
  ? {
      src: `data:image/png;base64,${cardImage.toString("base64")}`,
      width: cardImage.readUInt32BE(16),
      height: cardImage.readUInt32BE(20),
    }
  : undefined;

const outputs = [
  {
    title: "Email",
    description: "A compact, inbox-ready version of the profile.",
    label: "View email",
    href: "email.html",
  },
  {
    title: "Web page",
    description: "A responsive page for sharing the full profile.",
    label: "View web page",
    href: "page.html",
  },
  {
    title: "PDF",
    description: "A print-ready profile you can save or share.",
    label: "Open PDF",
    href: "profile.pdf",
  },
  {
    title: "PNG",
    description: "A crisp image card for posts and previews.",
    label: "View PNG",
    href: "card.png",
  },
];

const page = (
  <Page width={1040} theme={theme} title="DevPrint Elements">
    <Section
      style={{
        alignItems: "center",
        backgroundColor: token("colors.heat.off"),
        gap: 24,
        padding: [80, 24],
        textAlign: "center",
        mobile: { padding: [56, 20], gap: 20 },
      }}
    >
      <Column style={{ alignItems: "center", gap: 16, maxWidth: 760 }}>
        <Heading
          level={1}
          style={{
            color: token("colors.foreground"),
            fontSize: 56,
            fontWeight: 700,
            lineHeight: 1.1,
            mobile: { fontSize: 38 },
          }}
        >
          DevPrint Elements
        </Heading>
        <Text
          style={{
            color: token("colors.muted"),
            fontSize: 18,
            lineHeight: 1.5,
            mobile: { fontSize: 16 },
          }}
        >
          One GitHub profile. Four outputs. One Hyper Elements template.
        </Text>
      </Column>
      <Row
        style={{
          alignItems: "center",
          gap: 12,
          justifyContent: "center",
          mobile: { gap: 12 },
        }}
      >
        <Button
          href={repoUrl}
          style={{
            backgroundColor: token("colors.primary"),
            borderRadius: 8,
            color: token("colors.primaryForeground"),
            padding: [12, 20],
            hover: { backgroundColor: token("colors.heat.mid") },
          }}
        >
          View on GitHub
        </Button>
        <Button
          href="#outputs"
          style={{
            backgroundColor: token("colors.background"),
            border: {
              width: 1,
              style: "solid",
              color: token("colors.border"),
            },
            borderRadius: 8,
            color: token("colors.foreground"),
            padding: [12, 20],
            hover: { backgroundColor: token("colors.heat.off") },
          }}
        >
          See the outputs
        </Button>
      </Row>
    </Section>

    <Section
      style={{
        alignItems: "center",
        gap: 20,
        padding: [64, 24],
        mobile: { padding: [48, 20], gap: 16 },
      }}
    >
      <Heading
        level={2}
        style={{
          fontSize: 32,
          mobile: { fontSize: 26 },
        }}
      >
        Live preview
      </Heading>
      <Column
        style={{
          alignItems: "center",
          gap: 16,
          maxWidth: 720,
          width: "100%",
        }}
      >
        <StatsCard stats={stats} />
        <Text style={{ color: token("colors.muted"), fontSize: 13 }}>
          Rendered live from one component
        </Text>
        {cardImageSource && (
          <Image
            src={cardImageSource}
            alt="DevPrint profile card"
            style={{ borderRadius: 12, maxWidth: "100%", width: 360 }}
          />
        )}
      </Column>
    </Section>

    <Section
      id="outputs"
      style={{
        gap: 24,
        padding: [64, 24],
        mobile: { padding: [48, 20], gap: 20 },
      }}
    >
      <Heading
        level={2}
        style={{
          fontSize: 32,
          mobile: { fontSize: 26 },
        }}
      >
        Outputs
      </Heading>
      <Grid columns={2} style={{ gap: 16, mobile: { gap: 12 } }}>
        {outputs.map((output) => (
          <Column
            key={output.title}
            style={{
              border: {
                width: 1,
                style: "solid",
                color: token("colors.border"),
              },
              borderRadius: 12,
              gap: 12,
              padding: 24,
              mobile: { padding: 20 },
            }}
          >
            <Heading level={3} style={{ fontSize: 22, mobile: { fontSize: 20 } }}>
              {output.title}
            </Heading>
            <Text style={{ color: token("colors.muted"), lineHeight: 1.5 }}>
              {output.description}
            </Text>
            <Button
              href={output.href}
              style={{
                alignSelf: "start",
                backgroundColor: token("colors.primary"),
                borderRadius: 8,
                color: token("colors.primaryForeground"),
                padding: [10, 16],
                hover: { backgroundColor: token("colors.heat.mid") },
              }}
            >
              {output.label}
            </Button>
          </Column>
        ))}
      </Grid>
    </Section>

    <Section
      style={{
        gap: 24,
        padding: [64, 24],
        mobile: { padding: [48, 20], gap: 20 },
      }}
    >
      <Heading
        level={2}
        style={{
          fontSize: 32,
          mobile: { fontSize: 26 },
        }}
      >
        How it works
      </Heading>
      <Row style={{ gap: 16 }}>
        <Column
          style={{
            border: { width: 1, style: "solid", color: token("colors.border") },
            borderRadius: 12,
            gap: 8,
            padding: 20,
          }}
        >
          <Heading
            level={3}
            style={{ color: token("colors.primary"), fontSize: 20, mobile: { fontSize: 18 } }}
          >
            Fetch GitHub data
          </Heading>
          <Text style={{ color: token("colors.muted"), lineHeight: 1.5 }}>
            Gather profile and repository stats into one data model.
          </Text>
        </Column>
        <Column
          style={{
            border: { width: 1, style: "solid", color: token("colors.border") },
            borderRadius: 12,
            gap: 8,
            padding: 20,
          }}
        >
          <Heading
            level={3}
            style={{ color: token("colors.primary"), fontSize: 20, mobile: { fontSize: 18 } }}
          >
            One shared component tree
          </Heading>
          <Text style={{ color: token("colors.muted"), lineHeight: 1.5 }}>
            Build the profile once with reusable Hyper Elements.
          </Text>
        </Column>
        <Column
          style={{
            border: { width: 1, style: "solid", color: token("colors.border") },
            borderRadius: 12,
            gap: 8,
            padding: 20,
          }}
        >
          <Heading
            level={3}
            style={{ color: token("colors.primary"), fontSize: 20, mobile: { fontSize: 18 } }}
          >
            Render to four formats
          </Heading>
          <Text style={{ color: token("colors.muted"), lineHeight: 1.5 }}>
            Export the same structure as email, web, PDF, and PNG.
          </Text>
        </Column>
      </Row>
    </Section>

    <Section
      style={{
        border: {
          top: { width: 1, style: "solid", color: token("colors.border") },
        },
        padding: [24, 24],
        textAlign: "center",
        mobile: { padding: [24, 20] },
      }}
    >
      <Text style={{ color: token("colors.muted"), fontSize: 13 }}>
        <Link
          href={repoUrl}
          style={{
            color: token("colors.primary"),
            hover: { color: token("colors.foreground") },
          }}
        >
          GitHub repository
        </Link>
        {" · Built for the Hyper Elements Template Challenge"}
      </Text>
    </Section>
  </Page>
);

const report = validate(page);
console.log(report.diagnostics);
if (!report.valid) {
  throw new Error("Showcase template validation failed.");
}

const { html, diagnostics } = await render(page);
console.log(diagnostics);
await mkdir("out", { recursive: true });
await writeFile("out/index.html", html);
