import styles from "./footer.stylex";

const copyright = `© ${new Date().getFullYear()} Dylan Yeo. All rights reserved.`;

export default function Footer() {
    return (
        <footer sx={styles.footer}>
            <p>Project made with ❤️</p>
            <p textContent={copyright} />
        </footer>
    );
}