import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import styles from './jobic.module.css';

const capabilities = [
  { title: 'Content and revisions', text: 'Edit pages and posts in a block editor. Preview a localized draft, organize content with taxonomies, and revisit revisions when a piece needs to change.' },
  { title: 'Editorial workflows', text: 'Move posts through configured stages on a Kanban board. Simulate a workflow before applying it to see which transitions and checks a draft would encounter.' },
  { title: 'Shared media library', text: 'Browse and select assets while editing. Preview supported images, documents, audio, video, and 3D files in the file manager.' },
  { title: 'Languages and localization', text: 'Manage active languages and edit localized content. The admin supports English and Persian, right-to-left layouts, and language-aware dates.' },
  { title: 'Role-based access', text: 'Use Rolix to grant access to specific admin pages and actions. Editorial workflows can further restrict which stages and transitions a role can use.' },
  { title: 'Extensions and integration', text: 'Extend Jobic through hooks, Laravel service providers, and registered views. Manage compatible extensions through installation, activation, and upgrades.' },
];

const packages = [
  ['Laravel Post', 'Structured content, metadata, and revisions'],
  ['Laravel Flow', 'Workflow stages and transitions'],
  ['JobMetric Media', 'File management and asset previews'],
  ['Rolix', 'Roles and permission rules'],
  ['Laravel Language and Translation', 'Language records and translatable fields'],
];

export default function Jobic(): ReactNode {
  return (
    <Layout title="Jobic CMS"
      description="Explore the Jobic Laravel CMS, from its block editor and editorial workflows to role-based access, localization, and open-source extensions.">
      <main className={styles.product}>
        <header className={styles.hero}>
          <div className={styles.wrap}>
            <div>
              <p className={styles.kicker}>A Laravel CMS from JobMetric</p>
              <h1>Jobic</h1>
              <p className={styles.tagline}>A workspace for your team.<br />A Laravel application for your developers.</p>
              <p>Manage content, media, languages, and editorial workflows in one place. Use Laravel to build the features that make your website yours.</p>
              <div className={styles.actions}>
                <a className={styles.primary} href="#workspace">Explore the workspace</a>
                <a className={styles.secondary} href="#getting-started">Getting started</a>
              </div>
            </div>
            <figure className={styles.board}>
              <div className={styles.boardHeader}><strong>Editorial workspace</strong><span>Example workflow</span></div>
              <ol aria-label="Illustrative editorial stages">
                <li><span>Draft</span><strong>Write and preview</strong><small>Block editor and media</small></li>
                <li><span>Review</span><strong>Check the content</strong><small>Role-based transitions</small></li>
                <li><span>Publish</span><strong>Release the approved version</strong><small>Publishing and revisions</small></li>
              </ol>
              <figcaption>Illustration of a publishing workflow in Jobic</figcaption>
            </figure>
          </div>
        </header>

        <section className={styles.wrap} id="workspace" aria-labelledby="workspace-title">
          <p className={styles.kicker}>Inside the product</p>
          <h2 id="workspace-title">Explore the workspace</h2>
          <p className={styles.intro}>From the first draft to the published site, each part of the workspace serves a different job.</p>
          <div className={styles.features}>
            {capabilities.map(({title, text}) => (
              <article key={title}><h3>{title}</h3><p>{text}</p></article>
            ))}
          </div>
        </section>

        <section className={styles.tinted} aria-labelledby="laravel-title">
          <div className={styles.wrap}>
            <div className={styles.split}>
              <div>
                <p className={styles.kicker}>Architecture</p>
                <h2 id="laravel-title">Laravel is the core of Jobic</h2>
                <p>Your site remains a Laravel application. Use Eloquent for data, Blade for views, policies for authorization, and queues for background work. When the business needs a custom feature, your team can build it with familiar Laravel conventions.</p>
                <p>Jobic assembles open-source JobMetric packages for common application needs. Teams can inspect those packages, contribute improvements, and use them independently.</p>
                <Link className={styles.textLink} to="/packages/intro">Browse the package documentation</Link>
              </div>
              <dl className={styles.packageList}>
                {packages.map(([name, purpose]) => <div key={name}><dt>{name}</dt><dd>{purpose}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        <section className={styles.wrap} aria-labelledby="use-cases-title">
          <p className={styles.kicker}>Use cases</p>
          <h2 id="use-cases-title">Where Jobic fits</h2>
          <div className={styles.useCases}>
            <article><h3>Publishing and multilingual sites</h3><p>Give editorial teams a shared place to organize assets, review posts, and maintain language-specific content.</p></article>
            <article><h3>Business sites and catalogs</h3><p>Pair pages and media with a custom theme and build a catalog around your products or services.</p></article>
            <article><h3>Portals and commerce applications</h3><p>Use the CMS and permissions as a foundation, then implement membership, orders, or payments through modules and integrations.</p></article>
          </div>
        </section>

        <section className={styles.tinted} id="getting-started" aria-labelledby="getting-started-title">
          <div className={styles.wrap}>
            <p className={styles.kicker}>Getting started</p>
            <h2 id="getting-started-title">From installation to your first site</h2>
            <ol className={styles.steps}>
              <li><h3>Prepare your environment</h3><p>Set up a Laravel-compatible PHP environment, Redis, and an empty MySQL, MariaDB, or PostgreSQL database. Point the web server at the application's public directory.</p></li>
              <li><h3>Run the setup wizard</h3><p>Open the site to configure the database and Redis, choose the initial language, and create the administrator account.</p></li>
              <li><h3>Set up your workspace</h3><p>Choose your content structure and roles, add your design, and extend the application as your project needs grow.</p></li>
            </ol>
          </div>
        </section>

        <section className={styles.wrap} aria-labelledby="faq-title">
          <div className={styles.split}>
            <h2 id="faq-title">Common questions</h2>
            <div className={styles.faq}>
              <details><summary>Can our developers use their existing Laravel skills?</summary><p>Yes. Jobic uses standard Laravel code for models, policies, views, queues, and integrations. Your team can build project-specific behavior using the same framework.</p></details>
              <details><summary>Can we build a multilingual site?</summary><p>Jobic supports language-specific content, active language management, and English and Persian admin interfaces. Your theme and custom modules can provide their own translations.</p></details>
              <details><summary>Does Jobic include a ready-to-run store?</summary><p>Jobic supplies the CMS foundation. Storefront features such as checkout and payments depend on the modules and integrations you build or install.</p></details>
              <details><summary>Can we use JobMetric packages separately?</summary><p>Yes. The packages have their own documentation and can be adopted independently where they fit your Laravel application.</p></details>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
