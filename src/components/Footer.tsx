import { Link } from '../router';
import { siteMeta } from '../config/siteMeta';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <h2 className={styles.logo}>{siteMeta.websiteName}</h2>
            <p className={styles.tagline}>{siteMeta.tagline}</p>
            <div className={styles.info}>
              <p>{siteMeta.organizationName}</p>
              <p>{siteMeta.address}</p>
              <p>{siteMeta.email}</p>
              <p>{siteMeta.businessHours}</p>
            </div>
          </div>
          
          <div className={styles.linksGroup}>
            <h3 className={styles.linksTitle}>メニュー</h3>
            <ul className={styles.linksList}>
              {siteMeta.navigation.map((item) => (
                <li key={item.path}>
                  <Link to={item.path}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.linksGroup}>
            <h3 className={styles.linksTitle}>インフォメーション</h3>
            <ul className={styles.linksList}>
              <li><Link to="/privacy-policy">プライバシーポリシー</Link></li>
              <li><Link to="/terms">利用規約</Link></li>
              <li><a href={siteMeta.instagram} target="_blank" rel="noopener noreferrer">Instagram</a></li>
            </ul>
          </div>
        </div>

        <div className={styles.disclaimer}>
          <p>{siteMeta.disclaimer}</p>
          <p>{siteMeta.aboutDisclaimer}</p>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} {siteMeta.organizationName}. 無断転載を禁じます。</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
