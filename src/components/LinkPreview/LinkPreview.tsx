import styles from "./linkPreview.stylex";

type Props = {
    jxl: string;
    webp: string;
    title: string;
    link: string;
    anchorName: string;
};

export default function LinkPreview(props: Props) {
    return (
        <div sx={styles.container} style={{ "position-anchor": props.anchorName }}>
            <picture sx={styles.picture}>
                <source srcset={props.jxl} type="image/jxl" />
                <img sx={styles.image} src={props.webp} alt={props.title} loading="lazy" decoding="async" />
            </picture>

            <p sx={[styles.title, styles.truncate]} textContent={props.title} />
            <p sx={[styles.description, styles.truncate]} textContent={props.link} />
        </div>
    );
}
