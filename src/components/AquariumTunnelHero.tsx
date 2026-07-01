import { Link } from '../router';
import { siteMeta } from '../config/siteMeta';
import styles from './AquariumTunnelHero.module.css';

const AquariumTunnelHero = () => {
  return (
    <section className={styles.hero}>
      {/* First-viewport image is eager so the LCP candidate is discovered immediately. */}
      <div className={styles.bgWrapper}>
        <picture className={styles.bgPicture}>
          <source media="(max-width: 768px)" srcSet="/assets/tunnel_bg-mobile.jpg" />
          <img
            className={styles.bgImage}
            src="/assets/tunnel_bg-desktop.jpg"
            srcSet="/assets/tunnel_bg-mobile.jpg 640w, /assets/tunnel_bg-desktop.jpg 1024w"
            sizes="100vw"
            alt=""
            width={1024}
            height={1024}
            loading="eager"
            fetchPriority="high"
            aria-hidden="true"
          />
        </picture>
        <div className={styles.bgOverlay}></div>
      </div>
      
      {/* Subtle Floating Jellyfish */}
      <div className={styles.jellyfishContainer}>
        <div className={`${styles.jelly} ${styles.j1}`}></div>
        <div className={`${styles.jelly} ${styles.j2}`}></div>
        <div className={`${styles.jelly} ${styles.j3}`}></div>
      </div>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.textWrapper}>
          <span className={styles.badge}>都市型アクアリウム</span>
          <h1 className={styles.headline}>海の奥へ、<br />静かに近づく。</h1>
          <p className={styles.subtext}>{siteMeta.description}</p>
          
          <div className={styles.ctaGroup}>
            <Link to="/exhibits" className="btn btn-primary">
              展示を見る
            </Link>
            <Link to="/visit" className="btn btn-secondary">
              来館ガイドへ
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className={styles.scrollIndicator}>
        <span className={styles.scrollText}>スクロール</span>
        <div className={styles.scrollLine}></div>
      </div>
    </section>
  );
};

export default AquariumTunnelHero;
