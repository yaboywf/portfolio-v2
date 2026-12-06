import { Icon } from "@yaboywf/font-subsetter/react/stylex";
import pfpJxlSrcSet from "../../assets/pfp.png?w=400;600;800;1041&format=jxl&as=srcset";
import pfpWebp from "../../assets/pfp.png?w=800&format=webp";
import pfpWebpSrcSet from "../../assets/pfp.png?w=400;600;800;1041&format=webp&as=srcset";
import styles from "./intro.stylex";
import "@stylexjs/stylex";

const Intro = () => {
    return (
        <div sx={styles.container}>
            <picture sx={styles.picture}>
                <source type="image/jxl" srcSet={pfpJxlSrcSet} sizes="(max-width: 600px) 90vw, 794px" />
                <img
                    sx={styles.pfp}
                    src={pfpWebp}
                    srcSet={pfpWebpSrcSet}
                    sizes="(max-width: 600px) 90vw, 794px"
                    alt="Portrait of Dylan Yeo"
                    width={1041}
                    height={1511}
                    fetchPriority="high"
                    loading="eager"
                    decoding="async"
                />
            </picture>

            <div sx={styles.backgroundShade} aria-hidden="true" />

            <p sx={styles.subHeading}>Hello! I'm</p>

            <h1 sx={styles.heading}>
                Dylan
                <span sx={styles.headingOutline}> Yeo</span>
            </h1>

            <div sx={styles.bio}>
                <p sx={styles.bioText}>Year 3 student based in Singapore pursuing a Diploma in Information Technology at Temasek Polytechnic.</p>

                <div sx={styles.socials}>
                    <a sx={styles.socialLink} href="https://github.com/yaboywf" target="_blank" rel="noopener noreferrer" aria-label="View my GitHub profile">
                        <Icon sx={styles.socialIcon} style="brands" icon="github" />
                    </a>

                    <a sx={styles.socialLink} href="https://www.linkedin.com/in/dylanyeowenfeng" target="_blank" rel="noopener noreferrer" aria-label="View my LinkedIn profile">
                        <Icon sx={styles.socialIcon} style="brands" icon="linkedin-in" />
                    </a>

                    <a sx={styles.socialLink} href="mailto:dylanyeowf@gmail.com" aria-label="Email me">
                        <Icon sx={styles.socialIcon} style="regular" icon="envelope" />
                    </a>

                    <a sx={styles.socialLink} href="https://www.instagram.com/yaboywf/" target="_blank" rel="noopener noreferrer" aria-label="View my Instagram profile">
                        <Icon sx={styles.socialIcon} style="brands" icon="instagram" />
                    </a>

                    <a sx={styles.socialLink} href="https://t.me/yaboywf" target="_blank" rel="noopener noreferrer" aria-label="View my Telegram profile">
                        <Icon sx={styles.socialIcon} style="brands" icon="telegram" />
                    </a>
                </div>

                <a sx={styles.button} href="/portfolio.pdf" download="portfolio.pdf">
                    View my Resume
                </a>
            </div>
        </div>
    );
};

export default Intro;
