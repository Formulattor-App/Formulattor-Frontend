import styles from "./Skeleton.module.css";

export type SkeletonVariant = "home" | "list" | "detail" | "cards" | "form" | "page" | "profile";

function Block({ className = "", style }: { className?: string; style?: React.CSSProperties }) {
  return <div className={`${styles.block} ${className}`} style={style} aria-hidden="true" />;
}

export default function Skeleton({ variant }: { variant: SkeletonVariant }) {
  return (
    <div className={styles.wrap} role="status" aria-label="Carregando conteúdo">
      {variant === "home" && (
        <>
          <Block className={styles.hero} />
          <div className={styles.grid3}>
            <Block className={styles.card} />
            <Block className={styles.card} />
            <Block className={styles.card} />
          </div>
          <Block className={styles.search} />
        </>
      )}

      {variant === "list" && (
        <>
          <div className={styles.chips}>
            <Block className={styles.chip} />
            <Block className={styles.chip} />
            <Block className={styles.chip} />
            <Block className={styles.chip} />
          </div>
          <div className={styles.circles}>
            {Array.from({ length: 6 }).map((_, i) => (
              <Block key={i} className={styles.circle} />
            ))}
          </div>
        </>
      )}

      {variant === "detail" && (
        <>
          <Block className={styles.title} />
          <Block className={styles.paragraph} />
          <div className={styles.grid2}>
            <Block className={styles.card} />
            <Block className={styles.card} />
          </div>
          <Block className={styles.question} />
        </>
      )}

      {variant === "cards" && (
        <div className={styles.grid3}>
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className={styles.courseCard}>
              <Block className={styles.courseIcon} />
              <Block className={styles.line} />
              <Block className={styles.lineShort} />
            </div>
          ))}
        </div>
      )}

      {variant === "form" && (
        <div className={styles.formCard}>
          <Block className={styles.title} />
          <Block className={styles.input} />
          <Block className={styles.input} />
          <Block className={styles.input} />
          <Block className={styles.button} />
        </div>
      )}

      {variant === "page" && (
        <>
          <Block className={styles.title} />
          <Block className={styles.card} />
          <Block className={styles.card} />
          <Block className={styles.card} />
        </>
      )}

      {variant === "profile" && (
        <>
          <div className={styles.profileHead}>
            <Block className={styles.avatar} />
            <div className={styles.profileLines}>
              <Block className={styles.title} />
              <Block className={styles.line} />
            </div>
          </div>
          <Block className={styles.card} />
          <Block className={styles.card} />
        </>
      )}
    </div>
  );
}
