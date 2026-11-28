import {
    Canvas,
    Column,
    Heading,
    Image,
    Row,
    Text,
    token,
} from "@hyper-elements/react";
import type { Stats } from "../data.js";
import { theme } from "../theme.js";
import { HeatmapSvg } from "./Heatmap.js";

export function ShareCard({ stats }: { stats: Stats }) {
    const statsItems = [
        { label: "Stars", value: stats.totalStars },
        { label: "Repos", value: stats.public_repo_count },
        { label: "Followers", value: stats.followers },
        { label: "Following", value: stats.following },
        { label: "Forks", value: stats.fork_count },
    ];
    const shownWeeks = stats.coloredWeeks.slice(-44);
    const contributions = shownWeeks
        .flatMap((week) => week.days)
        .reduce((sum, day) => sum + day.count, 0);

    return (
        <Canvas
            width={1200}
            height={630}
            theme={theme}
            style={{
                padding: 48,
                gap: 24,
                fontFamily: "Inter",
                justifyContent: "center",
            }}
        >
            <Row style={{ alignItems: "center", gap: 24 }}>
                <Image
                    src={{
                        src: `${stats.avatar_url}&s=200`,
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
                            fontSize: 50,
                            fontWeight: 700,
                            lineHeight: 1,
                        }}
                    >
                        {stats.name ?? stats.login}
                    </Heading>
                    <Text
                        style={{
                            color: token("colors.muted"),
                            fontSize: 24,
                            fontWeight: 400,
                        }}
                    >
                        @{stats.login}
                    </Text>
                    {stats.bio && (
                        <Text
                            style={{
                                color: token("colors.foreground"),
                                fontSize: 17,
                                fontWeight: 400,
                                lineHeight: 1.4,
                            }}
                        >
                            {stats.bio}
                        </Text>
                    )}
                </Column>
            </Row>

            <Row
                stackOnMobile={false}
                style={{ alignItems: "center", justifyContent: "space-between" }}
            >
                {statsItems.map(({ label, value }) => (
                    <Column
                        key={label}
                        style={{ alignItems: "center", gap: 4, flex: 1 }}
                    >
                        <Text
                            style={{
                                color: token("colors.foreground"),
                                fontSize: 38,
                                fontWeight: 700,
                                lineHeight: 1,
                            }}
                        >
                            {value.toLocaleString("en-US")}
                        </Text>
                        <Text
                            style={{
                                color: token("colors.muted"),
                                fontSize: 15,
                                fontWeight: 400,
                            }}
                        >
                            {label}
                        </Text>
                    </Column>
                ))}
            </Row>

            <Row
                stackOnMobile={false}
                style={{ alignItems: "center", gap: 24, justifyContent: "space-between" }}
            >
                <Column style={{ gap: 8 }}>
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
                        cell={17}
                        gap={3}
                        pad={0}
                    />
                </Column>

                <Column style={{ gap: 10, width: 185 }}>
                    <Text
                        style={{
                            color: token("colors.foreground"),
                            fontSize: 16,
                            fontWeight: 700,
                        }}
                    >
                        Top languages
                    </Text>
                    {stats.topLangs.map(([language]) => (
                        <Text
                            key={language}
                            style={{
                                color: token("colors.muted"),
                                fontSize: 15,
                                fontWeight: 400,
                            }}
                        >
                            {language}
                        </Text>
                    ))}
                </Column>
            </Row>
        </Canvas>
    );
}
