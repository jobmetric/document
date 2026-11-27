import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

export default function Footer() {
  const mark = useBaseUrl('/img/faveicon.svg');
  const sitemap = useBaseUrl('/sitemap/');

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.columns}>
          <div>
            <Link to="/" className={styles.brand}><img src={mark} alt="" width="32" height="32" />JobMetric</Link>
            <p>We build Jobic, a modular CMS with Laravel at its core, and the open-source packages behind it.</p>
          </div>
          <nav className={styles.links} aria-label="Product and resources">
            <div>
              <h2>Explore</h2>
              <ul>
                <li><Link to="/jobic">Jobic CMS</Link></li>
                <li><Link to="/packages/intro">Package documentation</Link></li>
                <li><Link to="/blog">Blog</Link></li>
                <li><a href={sitemap}>Sitemap</a></li>
              </ul>
            </div>
            <div>
              <h2>JobMetric</h2>
              <ul>
                <li><Link to="/team">Team</Link></li>
                <li><Link href="https://github.com/jobmetric">GitHub</Link></li>
              </ul>
            </div>
          </nav>
        </div>
        <div className={styles.legal}>© {new Date().getUTCFullYear()} JobMetric</div>
      </div>
    </footer>
  );
}
