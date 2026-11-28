import { mkdir, readFile, writeFile } from "node:fs/promises";
import {
    Column,
    Document,
    Heading,
    Image,
    Row,
    Text,
    formatDiagnostics,
    token,
} from "@hyper-elements/react";
import { renderPdf } from "@hyper-elements/react/pdf";
import type { Stats } from "./data.js";
import { HeatmapSvg } from "./components/Heatmap.js";
import { theme } from "./theme.js";

const stats: Stats = JSON.parse(
    await readFile("fixtures/stats.json", "utf-8"),
);

const avatarSrc = `${stats.avatar_url}&s=200`;
const avatarResponse = await fetch(avatarSrc);

if (!avatarResponse.ok) {
    throw new Error(`Failed to fetch avatar: ${avatarResponse.status}`);
}

const avatarBuffer = Buffer.from(await avatarResponse.arrayBuffer());
const shownWeeks = stats.coloredWeeks.slice(-44);
const contributions = shownWeeks
    .flatMap((week) => week.days)
    .reduce((sum, day) => sum + day.count, 0);

const pdf = (
    <Document
        size="A4"
        orientation="landscape"
        margin={24}
        theme={theme}
        title={`${stats.name ?? stats.login} on GitHub`}
    >
        <Document.Page
            style={{
                backgroundColor: token("colors.background"),
                alignItems: "center",
            }}
        >
            <Column
                style={{
                    height: 547,
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 28,
                }}
            >
            <Row
                stackOnMobile={false}
                style={{ alignItems: "center", gap: 24, justifyContent: "center" }}
            >
                <Image
                    src={{
                        src: avatarSrc,
                        width: 200,
                        height: 200,
                    }}
                    alt={stats.name ?? stats.login}
                    style={{
                        width: 120,
                        height: 120,
                        borderRadius: 60,
                        flex: "none",
                    }}
                />

                <Column style={{ gap: 6 }}>
                    <Heading
                        level={1}
                        style={{
                            color: token("colors.foreground"),
                            fontSize: 52,
                            fontWeight: 700,
                        }}
                    >
                        {stats.name ?? stats.login}
                    </Heading>
                    <Text
                        style={{
                            color: token("colors.muted"),
                            fontSize: 24,
                        }}
                    >
                        @{stats.login}
                    </Text>
                    {stats.bio && (
                        <Text
                            style={{
                                color: token("colors.foreground"),
                                fontSize: 18,
                            }}
                        >
                            {stats.bio}
                        </Text>
                    )}
                </Column>
            </Row>

            <Row
                stackOnMobile={false}
                style={{ justifyContent: "center", gap: 96 }}
            >
                {[
                    ["Stars", stats.totalStars],
                    ["Repos", stats.public_repo_count],
                    ["Followers", stats.followers],
                ].map(([label, value]) => (
                    <Column
                        key={String(label)}
                        style={{ alignItems: "center", gap: 4, flex: "none" }}
                    >
                        <Text
                            style={{
                                color: token("colors.foreground"),
                                fontSize: 56,
                                fontWeight: 700,
                            }}
                        >
                            {Number(value).toLocaleString("en-US")}
                        </Text>
                        <Text
                            style={{
                                color: token("colors.muted"),
                                fontSize: 16,
                            }}
                        >
                            {String(label)}
                        </Text>
                    </Column>
                ))}
            </Row>

            <Column style={{ gap: 10 }}>
                <Text
                    style={{
                        color: token("colors.muted"),
                        fontSize: 14,
                        fontWeight: 400,
                    }}
                >
                    {contributions.toLocaleString("en-US")} contributions · last{" "}
                    {shownWeeks.length} weeks
                </Text>
                <HeatmapSvg
                    weeks={stats.coloredWeeks}
                    limit={44}
                    cell={15}
                    gap={3}
                    pad={0}
                />
            </Column>
            </Column>
        </Document.Page>
    </Document>
);

const { pdf: pdfBytes, diagnostics } = await renderPdf(pdf, {
    fonts: [
        {
            family: "Inter",
            src: await readFile(
                "node_modules/@fontsource/inter/files/inter-latin-400-normal.woff",
            ),
            weight: 400,
        },
        {
            family: "Inter",
            src: await readFile(
                "node_modules/@fontsource/inter/files/inter-latin-700-normal.woff",
            ),
            weight: 700,
        },
    ],
    images: {
        [avatarSrc]: avatarBuffer,
    },
});

console.log("PDF diagnostics:\n" + formatDiagnostics(diagnostics));

await mkdir("out", { recursive: true });
await writeFile("out/profile.pdf", pdfBytes);
console.log("Wrote out/profile.pdf");