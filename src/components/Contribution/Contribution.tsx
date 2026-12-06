import styles from "./contribution.stylex";
import rawContributions from "/public/data/contributions.jsonl?raw";

type Contribution = {
    date: string;
    count: number;
    level: 0 | 1 | 2 | 3 | 4;
};

const BLOCK_SIZE = 15;
const BLOCK_MARGIN = 4;
const STEP = BLOCK_SIZE + BLOCK_MARGIN;
const LABEL_HEIGHT = 24;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const LEVEL_COLORS = ["#161b22", "#0e4429", "#006d32", "#26a641", "#39d353"];

const contributions: Contribution[] = rawContributions
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => JSON.parse(line));

const offset = contributions.length ? new Date(contributions[0].date).getUTCDay() : 0;

let total = 0;

const cells = contributions.map((day, index) => {
    const position = index + offset;
    const date = new Date(day.date);

    total += day.count;

    return {
        x: Math.floor(position / 7) * STEP,
        y: LABEL_HEIGHT + (position % 7) * STEP,
        color: LEVEL_COLORS.at(day.level),
        tooltip: `${day.count} contributions on ${day.date}`,
        month: MONTHS.at(date.getUTCMonth()),
        showMonth: index === 0 || date.getUTCDate() === 1,
    };
});

const monthLabels = cells.filter((cell) => cell.showMonth);
const weeks = Math.ceil((contributions.length + offset) / 7);

const graphWidth = Math.max(0, weeks * STEP - BLOCK_MARGIN);
const graphHeight = LABEL_HEIGHT + 7 * STEP - BLOCK_MARGIN;

const summary = `${total.toLocaleString("en-SG")} contributions in the last year`;

export default function Contributions() {
    return (
        <div sx={styles.container}>
            <p sx={styles.title}>GitHub Contributions</p>

            <div sx={styles.calendar} data-lenis-prevent-horizontal>
                <svg sx={styles.graph} width={graphWidth} height={graphHeight} role="img" aria-label={`${total} GitHub contributions in the last year`}>
                    {monthLabels.map((label) => (
                        <text x={label.x} y={14} font-size="14" fill="currentColor" textContent={label.month} />
                    ))}

                    {cells.map((cell) => (
                        <rect x={cell.x} y={cell.y} width={BLOCK_SIZE} height={BLOCK_SIZE} rx={3} fill={cell.color}>
                            <title textContent={cell.tooltip} />
                        </rect>
                    ))}
                </svg>
            </div>

            <div sx={styles.footer}>
                <span textContent={summary} />

                <div sx={styles.legend}>
                    <span>Less</span>

                    <svg width={5 * STEP - BLOCK_MARGIN} height={BLOCK_SIZE} aria-hidden="true">
                        {LEVEL_COLORS.map((color, index) => (
                            <rect x={index * STEP} width={BLOCK_SIZE} height={BLOCK_SIZE} rx={3} fill={color} />
                        ))}
                    </svg>

                    <span>More</span>
                </div>
            </div>
        </div>
    );
}
