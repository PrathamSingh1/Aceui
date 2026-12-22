import { Analytics, Tour, Plans, Calculator } from "./sections";
import styles from "./sections.module.css";

const sections = {
  "feature-grid": { View: Analytics, light: false },
  "feature-tour": { View: Tour, light: true },
  "pricing-plans": { View: Plans, light: true },
  "team-pricing": { View: Calculator, light: false },
};

export function isSection(slug: string): slug is keyof typeof sections {
  return Object.hasOwn(sections, slug);
}

export function SectionPreview({
  slug,
  thumbnail = false,
}: {
  slug: keyof typeof sections;
  thumbnail?: boolean;
}) {
  const { View, light } = sections[slug];
  return (
    <div className={thumbnail ? styles.thumbnail : styles.live}>
      <section className={light ? styles.sky : styles.night}>
        <div className={styles.content}>
          <View />
        </div>
      </section>
    </div>
  );
}
