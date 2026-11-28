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
    ];

    return (
        <Canvas
            width={1200}
            height={630}
            theme={theme}
            style={{
                padding: 64,
                gap: 36,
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
                            fontSize: 56,
                            fontWeight: 700,
                            lineHeight: 1,
                        }}
                    >
                        {stats.name ?? stats.login}
                    </Heading>
                    <Text
                        style={{
                            color: token("colors.muted"),
                            fontSize: 28,
                            fontWeight: 400,
                        }}
                    >
                        @{stats.login}
                    </Text>
                    {stats.bio && (
                        <Text
                            style={{
                                color: token("colors.foreground"),
                                fontSize: 20,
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
                style={{ justifyContent: "start", gap: 96 }}
            >
                {statsItems.map(({ label, value }) => (
                    <Column
                        key={label}
                        style={{ alignItems: "center", gap: 4, flex: "none" }}
                    >
                        <Text
                            style={{
                                color: token("colors.foreground"),
                                fontSize: 64,
                                fontWeight: 700,
                                lineHeight: 1,
                            }}
                        >
                            {value.toLocaleString("en-US")}
                        </Text>
                        <Text
                            style={{
                                color: token("colors.muted"),
                                fontSize: 20,
                                fontWeight: 400,
                            }}
                        >
                            {label}
                        </Text>
                    </Column>
                ))}
            </Row>

            <HeatmapSvg
                weeks={stats.coloredWeeks}
                limit={44}
                cell={20}
                gap={4}
                pad={0}
            />
        </Canvas>
    );
}