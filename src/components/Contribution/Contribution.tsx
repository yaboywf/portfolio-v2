import { GitHubCalendar } from "react-github-calendar";
import styles from "./contribution.stylex";
import "@stylexjs/stylex";

export default function Contributions() {
    return (
        <div sx={styles.container}>
            <p sx={styles.title}>GitHub Contributions</p>

            <div sx={styles.calendar}>
                <GitHubCalendar username="yaboywf" blockSize={15} blockMargin={4} fontSize={14} />
            </div>
        </div>
    );
}
