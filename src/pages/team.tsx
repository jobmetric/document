import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import styles from './team.module.css';

const members = [
  {
    name: 'Majid Mohammadian',
    role: 'Team Lead',
    monogram: 'MM',
    portrait: 'img/majid-mohammadian.png',
    links: [
      {label: 'GitHub', href: 'https://github.com/MajidMohammadian'},
      {label: 'Email', href: 'mailto:majeedmohammadian@gmail.com'},
      {label: 'Instagram', href: 'https://instagram.com/majeedmohammadian'},
      {label: 'Telegram', href: 'https://t.me/majeedmohammadian'},
    ],
  },
  {
    name: 'Matin Bagheri',
    role: 'Developer',
    monogram: 'MB',
    links: [],
  },
];

export default function Team(): ReactNode {
  const baseUrl = useBaseUrl('/');
  return (
    <Layout title="Team" description="Meet the JobMetric team behind Jobic and its open-source Laravel packages.">
      <main className={styles.team}>
        <header className={styles.hero}>
          <div className={styles.shell}>
            <p className={styles.kicker}>About JobMetric</p>
            <h1>Meet the team<br />behind <em>Jobic.</em></h1>
            <p className={styles.lead}>We build Jobic, a modular CMS with Laravel at its core, and open-source packages that developers can use in their own applications.</p>
          </div>
        </header>

        <section className={`${styles.shell} ${styles.people}`} aria-labelledby="members-title">
          <h2 id="members-title">The JobMetric team</h2>
          <div className={styles.cards}>
            {members.map(({name, role, monogram, portrait, links}) => (
              <article key={name} className={styles.card}>
                <div className={styles.monogram} aria-hidden="true">
                  {portrait
                    ? <img className={styles.portrait} src={baseUrl + portrait} alt="" width={500} height={500} />
                    : <span>{monogram}</span>}
                </div>
                <div className={styles.profile}>
                  <p className={styles.role}>{role}</p>
                  <h3>{name}</h3>
                  {links.length > 0 && (
                    <ul className={styles.contacts} aria-label={`Connect with ${name}`}>
                      {links.map(({label, href}) => <li key={label}><Link href={href}>{label}</Link></li>)}
                    </ul>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.invitation} aria-labelledby="contribute-title">
          <div className={styles.shell}>
            <div>
              <p className={styles.kicker}>Open source</p>
              <h2 id="contribute-title">Work with us in the open</h2>
              <p>Explore the packages, report an issue, or propose an improvement on GitHub.</p>
            </div>
            <div className={styles.actions}>
              <Link href="https://github.com/jobmetric">JobMetric on GitHub</Link>
              <Link to="/packages/intro">Package documentation</Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
