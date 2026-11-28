import {
    Column,
    Grid,
    Heading,
    Image,
    Row,
    Span,
    Text,
    token,
} from "@hyper-elements/react";
import type { Stats } from "../data.js";
import { HeatmapSvg, HeatmapTable } from "./Heatmap.js";
export const MONO =
    "SFMono-Regular, Menlo, Consolas, 'Liberation Mono', 'Courier New', monospace";
const BAR_CELLS = 32;

function textBar(percentage: number) {
    const filled =
        percentage === 0
            ? 0
            : Math.max(1, Math.round((percentage / 100) * BAR_CELLS));
    return {
        filled: "█".repeat(filled),
        empty: "░".repeat(BAR_CELLS - filled),
    };
}

export function StatsCard({
    stats,
    variant = "page",
}: {
    stats: Stats;
    variant?: "email" | "page";
}) {
    const items = [
        { label: "Followers", value: stats.followers },
        { label: "Following", value: stats.following },
        { label: "Stars", value: stats.totalStars },
        { label: "Repos", value: stats.public_repo_count },
        { label: "Forks", value: stats.fork_count },
    ];
    const totalSize = stats.topLangs.reduce((sum, [, size]) => sum + size, 0);
    const shownWeeks = stats.coloredWeeks.slice(variant === "email" ? -20 : -53);
    const contributions = shownWeeks
        .flatMap((w) => w.days)
        .reduce((sum, d) => sum + d.count, 0);
    const line = {
        width: 1,
        style: "solid" as const,
        color: token("colors.border"),
    };

    return (
        <Column
            style={{
                backgroundColor: token("colors.heat.off"),
                border: line,
                borderRadius: 12,
                gap: 28,
                padding: 28,
                mobile: { gap: 22, padding: 20 },
            }}
        >
            <Row stackOnMobile={false} style={{ alignItems: "center", gap: 18 }}>
                <Image
                    src={{ src: `${stats.avatar_url}&s=200`, width: 200, height: 200 }}
                    alt={stats.name ?? stats.login}
                    style={{ width: 72, borderRadius: 36, flex: "none" }}
                />
                <Column style={{ gap: 4 }}>
                    <Heading
                        level={1}
                        style={{ fontSize: 24, lineHeight: 1.2, mobile: { fontSize: 20 } }}
                    >
                        {stats.name ?? stats.login}
                    </Heading>
                    <Text
                        style={{
                            color: token("colors.muted"),
                            fontFamily: MONO,
                            fontSize: 13,
                        }}
                    >
                        @{stats.login}
                    </Text>
                    {stats.bio && (
                        <Text
                            style={{ fontSize: 14, lineHeight: 1.5, mobile: { fontSize: 13 } }}
                        >
                            {stats.bio}
                        </Text>
                    )}
                </Column>
            </Row>

            <Row
                stackOnMobile={false}
                style={{ border: { top: line, bottom: line }, padding: [18, 0] }}
            >
                {items.map(({ label, value }, i) => (
                    <Column
                        key={label}
                        style={{
                            alignItems: "center",
                            gap: 4,
                            textAlign: "center",
                            ...(i === 0 ? {} : { border: { left: line } }),
                        }}
                    >
                        <Text
                            style={{
                                fontFamily: MONO,
                                fontSize: 24,
                                fontWeight: 700,
                                lineHeight: 1.1,
                                mobile: { fontSize: 18 },
                            }}
                        >
                            {value.toLocaleString("en-US")}
                        </Text>
                        <Text
                            style={{
                                color: token("colors.muted"),
                                fontSize: 12,
                                mobile: { fontSize: 10 },
                            }}
                        >
                            {label}
                        </Text>
                    </Column>
                ))}
            </Row>

            <Column style={{ gap: 12 }}>
                <Text
                    style={{
                        color: token("colors.muted"),
                        fontFamily: MONO,
                        fontSize: 11,
                        letterSpacing: 1.2,
                        textTransform: "uppercase",
                    }}
                >
                    {contributions.toLocaleString("en-US")} contributions · last{" "}
                    {shownWeeks.length} weeks
                </Text>
                {variant === "email" ? (
                    <HeatmapTable weeks={stats.coloredWeeks} limit={20} />
                ) : (
                    <HeatmapSvg weeks={stats.coloredWeeks} limit={53} />
                )}
            </Column>

            <Column style={{ gap: 14 }}>
                <Text
                    style={{
                        color: token("colors.muted"),
                        fontFamily: MONO,
                        fontSize: 11,
                        letterSpacing: 1.2,
                        textTransform: "uppercase",
                    }}
                >
                    Top languages
                </Text>
                {stats.topLangs.length === 0 ? (
                    <Text style={{ color: token("colors.muted"), fontSize: 13 }}>
                        No language data.
                    </Text>
                ) : (
                    <Grid columns={2} style={{ gap: 18 }}>
                        {stats.topLangs.map(([lang, size]) => {
                            const pct =
                                totalSize === 0 ? 0 : Math.round((size / totalSize) * 100);
                            const bar = textBar(pct);
                            return (
                                <Column key={lang} style={{ gap: 6 }}>
                                    <Row
                                        stackOnMobile={false}
                                        style={{ alignItems: "center", gap: 8 }}
                                    >
                                        <Text style={{ flex: 1, fontSize: 14, fontWeight: 600 }}>
                                            {lang}
                                        </Text>
                                        <Text
                                            style={{
                                                color: token("colors.muted"),
                                                flex: "none",
                                                fontFamily: MONO,
                                                fontSize: 13,
                                            }}
                                        >
                                            {pct}%
                                        </Text>
                                    </Row>
                                    <Text
                                        style={{ fontFamily: MONO, fontSize: 11, lineHeight: 1 }}
                                    >
                                        <Span style={{ color: token("colors.heat.mid") }}>
                                            {bar.filled}
                                        </Span>
                                        <Span style={{ color: token("colors.border") }}>
                                            {bar.empty}
                                        </Span>
                                    </Text>
                                </Column>
                            );
                        })}
                    </Grid>
                )}
            </Column>
        </Column>
    );
}