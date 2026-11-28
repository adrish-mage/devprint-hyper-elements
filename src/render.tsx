import { mkdir, readFile, writeFile } from "node:fs/promises";
import {
    Button,
    Email,
    Link,
    Page,
    Row,
    Section,
    Span,
    Text,
    formatDiagnostics,
    outline,
    render,
    token,
    validate,
} from "@hyper-elements/react";
import { emailClients } from "@hyper-elements/email-clients";
import { MONO, StatsCard } from "./components/StatsCard.js";
import type { Stats } from "./data.js";
import { theme } from "./theme.js";

const stats: Stats = JSON.parse(await readFile("fixtures/stats.json", "utf-8"));
const profileUrl = `https://github.com/${stats.login}`;
const displayName = stats.name ?? stats.login;
const line = {
    width: 1,
    style: "solid" as const,
    color: token("colors.border"),
};

const wordmark = (
    <Text style={{ fontFamily: MONO, fontSize: 14, fontWeight: 700 }}>
        devprint
        <Span style={{ color: token("colors.muted"), fontWeight: 400 }}> / elements</Span>
    </Text>
);

const email = (
    <Email
        width={600}
        theme={theme}
        title={`${displayName} on GitHub`}
        previewText={`@${stats.login} · ${stats.public_repo_count} repos · ${stats.totalStars} stars`}
        style={{ gap: 0 }}
    >
        <Section style={{ padding: [28, 20, 16, 20] }}>{wordmark}</Section>
        <Section style={{ padding: [0, 20] }}>
            <StatsCard stats={stats} variant="email" />
        </Section>
        <Section style={{ alignItems: "center", padding: [28, 20, 8, 20] }}>
            <Button
                href={profileUrl}
                style={{
                    borderRadius: 6,
                    fontWeight: 700,
                    padding: [12, 22],
                    hover: { backgroundColor: token("colors.heat.bright") },
                }}
            >
                Open profile on GitHub
            </Button>
        </Section>
        <Section style={{ alignItems: "center", padding: [16, 20, 32, 20] }}>
            <Text
                style={{
                    color: token("colors.muted"),
                    fontSize: 12,
                    textAlign: "center",
                }}
            >
                Rendered with Hyper Elements ·{" "}
                <Link href={profileUrl}>github.com/{stats.login}</Link>
            </Text>
        </Section>
    </Email>
);

const page = (
    <Page
        width={880}
        theme={theme}
        title={`${displayName} on GitHub`}
        description={`GitHub profile snapshot for @${stats.login}.`}
        style={{ gap: 0 }}
    >
        <Section style={{ border: { bottom: line }, padding: [18, 24] }}>
            <Row stackOnMobile={false} style={{ alignItems: "center", gap: 12 }}>
                {wordmark}
                <Text
                    style={{
                        color: token("colors.muted"),
                        flex: "none",
                        fontFamily: MONO,
                        fontSize: 13,
                        textAlign: "right",
                    }}
                >
                    <Link href={profileUrl} style={{ color: token("colors.muted") }}>
                        github.com/{stats.login}
                    </Link>
                </Text>
            </Row>
        </Section>
        <Section style={{ padding: [48, 24], mobile: { padding: [28, 16] } }}>
            <StatsCard stats={stats} />
        </Section>
        <Section style={{ border: { top: line }, padding: [20, 24] }}>
            <Text style={{ color: token("colors.muted"), fontSize: 12 }}>
                One component, four outputs: email, web page, PDF, PNG.
            </Text>
        </Section>
    </Page>
);

const emailReport = await validate(email, { plugins: [await emailClients()] });
console.log("Email diagnostics:\n" + formatDiagnostics(emailReport.diagnostics));
if (emailReport.valid) console.log(outline(email));

const pageReport = await validate(page);
console.log("Page diagnostics:\n" + formatDiagnostics(pageReport.diagnostics));

if (!emailReport.valid || !pageReport.valid) {
    throw new Error("Validation failed, fix the diagnostics above.");
}

const { html: emailHtml } = await render(email);
const { html: pageHtml } = await render(page);

await mkdir("out", { recursive: true });
await writeFile("out/email.html", emailHtml);
await writeFile("out/page.html", pageHtml);
console.log("Wrote out/email.html and out/page.html");