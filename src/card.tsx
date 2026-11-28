import { mkdir, readFile, writeFile } from "node:fs/promises";
import { formatDiagnostics } from "@hyper-elements/react";
import { renderImage } from "@hyper-elements/react/image";
import { ShareCard } from "./components/ShareCard.js";
import type { Stats } from "./data.js";

const stats: Stats = JSON.parse(
    await readFile("fixtures/stats.json", "utf-8"),
);

const avatarSrc = `${stats.avatar_url}&s=200`;
const avatarResponse = await fetch(avatarSrc);

if (!avatarResponse.ok) {
    throw new Error(
        `Failed to fetch avatar: ${avatarResponse.status} ${avatarResponse.statusText}`,
    );
}

const avatarBuffer = Buffer.from(await avatarResponse.arrayBuffer());

const { image, diagnostics } = await renderImage(
    <ShareCard stats={stats} />,
    {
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
        strict: true,
    },
);

console.log("Card diagnostics:\n" + formatDiagnostics(diagnostics));

await mkdir("out", { recursive: true });
await writeFile("out/card.png", image);
console.log("Wrote out/card.png");