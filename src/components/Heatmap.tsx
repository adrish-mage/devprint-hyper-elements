import {
  Rect,
  Svg,
  Table,
  TableCell,
  TableRow,
  token,
} from "@hyper-elements/react";
import { heat } from "../theme.js";
import { toCells, type Level } from "../heatmap.js";
import type { Stats } from "../data.js";

type Weeks = Stats["coloredWeeks"];

const CELL = 11;
const GAP = 3;
const PAD = 14;

// Page / Document / Canvas: Svg is allowed here, not in an Email.
export function HeatmapSvg({ weeks, limit = 53 }: { weeks: Weeks; limit?: number }) {
  const cells = toCells(weeks, limit);
  const cols = Math.min(limit, weeks.length);
  const width = PAD * 2 + cols * (CELL + GAP) - GAP;
  const height = PAD * 2 + 7 * (CELL + GAP) - GAP;

  return (
    <Svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      title="GitHub contributions"
      style={{ backgroundColor: token("colors.background"), borderRadius: 8 }}
    >
      {cells.map((c) => (
        <Rect
          key={c.date}
          x={PAD + c.x * (CELL + GAP)}
          y={PAD + c.y * (CELL + GAP)}
          width={CELL}
          height={CELL}
          rx={2}
          style={{ fill: heat[c.level] }}
        />
      ))}
    </Svg>
  );
}

// Email: a Table of colored cells, 7 rows (weekdays) by N weeks.
export function HeatmapTable({ weeks, limit = 20 }: { weeks: Weeks; limit?: number }) {
  const cells = toCells(weeks, limit);
  const cols = Math.min(limit, weeks.length);
  const grid: (Level | null)[][] = Array.from({ length: 7 }, () =>
    Array<Level | null>(cols).fill(null),
  );
  cells.forEach((c) => {
    const row = grid[c.y];
    if (row && c.x >= 0 && c.x < row.length) {
      row[c.x] = c.level;
    }
  });

  const gapLine = {
    width: 2,
    style: "solid" as const,
    color: token("colors.background"),
  };

  return (
    <Table style={{ backgroundColor: token("colors.background"), cellPadding: 0 }}>
      {grid.map((row, y) => (
        <TableRow key={y}>
          {row.map((level, x) => (
            <TableCell
              key={x}
              style={{
                width: 14,
                fontSize: 8,
                lineHeight: 1,
                backgroundColor: level ? heat[level] : token("colors.background"),
                border: gapLine,
              }}
            >
              {"\u00a0"}
            </TableCell>
          ))}
        </TableRow>
      ))}
    </Table>
  );
}