import {useState, type ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import JobicScene from '@site/src/components/JobicScene';
import styles from './index.module.css';

const capabilities = [
  {
    name: 'Content', heading: 'Give every kind of content its own structure.',
    text: 'Manage pages and posts with a block editor, language-specific drafts, previews, and revision history. Organize content with taxonomies and keep SEO fields with the entry.',
    title: 'Content editor', rows: ['Title, excerpt, and SEO', 'Block-based body', 'Preview and revisions'],
  },
  {
    name: 'Workflows', heading: 'Make editorial progress visible.',
    text: 'Use the Kanban board for posts to see work by stage, reorder cards, and move them through configured transitions. Permission rules control which stages and actions each role can access.',
    title: 'Editorial board', rows: ['Draft content', 'Review and transitions', 'Scheduling'],
  },
  {
    name: 'Media', heading: 'Keep assets within reach.',
    text: 'Use a shared file manager to browse media and select assets while editing. Preview supported images, documents, audio, video, and 3D files from the same workspace.',
    title: 'Media library', rows: ['Images and galleries', 'Audio and video', 'Documents and 3D assets'],
  },
  {
    name: 'Localization', heading: 'Build for more than one language.',
    text: 'Manage active languages and edit localized content. The admin supports English and Persian, including right-to-left layouts and language-aware date display.',
    title: 'Language settings', rows: ['English interface', 'Persian interface', 'Localized content and dates'],
  },
  {
    name: 'Access', heading: 'Give each role the access it needs.',
    text: 'Use Rolix permissions to control access to admin screens and actions. Jobic enforces those permissions when users open a page directly or send a request.',
    title: 'Role permissions', rows: ['Admin page access', 'Action permissions', 'Workflow permissions'],
  },
  {
    name: 'Extensions', heading: 'Add capabilities as the project grows.',
    text: 'Use service providers, hooks, and registered views to extend Jobic. The extension manager handles installation, activation, and upgrades for compatible extensions.',
    title: 'Extension manager', rows: ['Review and install', 'Activate or deactivate', 'Manage dependencies'],
  },
] as const;

function CapabilityExplorer() {
  const [index, setIndex] = useState(0);
  const current = capabilities[index];
  return (
    <section className={styles.section} id="capabilities" aria-labelledby="capabilities-title">
      <div className={styles.sectionIntro}>
        <p className={styles.eyebrow}>Inside Jobic</p>
        <h2 id="capabilities-title">One workspace for the people who build and run your site.</h2>
      </div>
      <div className={styles.switches} role="group" aria-label="Explore Jobic capabilities">
        {capabilities.map((capability, i) => (
          <button key={capability.name} type="button" aria-pressed={index === i}
            aria-controls="capability-detail" onClick={() => setIndex(i)}>
            {capability.name}
          </button>
        ))}
      </div>
      <div className={styles.explorer} id="capability-detail" aria-live="polite">
        <div key={current.name} className={styles.capabilityCopy}>
          <h3>{current.heading}</h3>
          <p>{current.text}</p>
        </div>
        <div className={styles.workspace}>
          <div className={styles.workspaceBar}><strong>{current.title}</strong><span>Illustration</span></div>
          <ul key={current.title} className={styles.workspaceRows}>
            {current.rows.map((row) => <li key={row}><span aria-hidden="true" />{row}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}

const useCases = [
  ['Publishing', 'Build an editorial site around structured content, review stages, and reusable media.'],
  ['Business websites', 'Create campaign pages, a service catalog, or a multilingual site with a custom theme.'],
  ['Portals', 'Use role-based access as the foundation for a member or customer workspace with custom workflows.'],
  ['Commerce', 'Build a storefront by integrating your catalog, orders, and payment provider with Laravel.'],
];

export default function Home(): ReactNode {
  return (
    <Layout title="Jobic CMS and open-source Laravel packages"
      description="Explore Jobic, the modular Laravel CMS from JobMetric. Manage content, media, languages, permissions, and editorial workflows in one extensible workspace.">
      <main className={styles.home}>
        <section className={styles.hero} aria-labelledby="home-title">
          <div className={styles.heroInner}>
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>Jobic from JobMetric</p>
              <h1 id="home-title">Your next website.<br /><em>Built on Laravel.</em></h1>
              <p className={styles.lead}>Jobic is a modular CMS for building and running websites with your own content, design, and business rules. Give your team an editorial workspace and your developers a Laravel application they can extend.</p>
              <div className={styles.actions}>
                <Link className={styles.primary} to="/jobic">Explore Jobic</Link>
                <a className={styles.secondary} href="#capabilities">See what it can do</a>
              </div>
            </div>
            <figure className={styles.visual}>
              <div className={styles.grid} aria-hidden="true" />
              <div className={styles.fallback} aria-hidden="true"><i /><i /><i /></div>
              <JobicScene />
              <figcaption><span>Your application</span><span>Jobic CMS</span><span>Laravel core</span></figcaption>
            </figure>
          </div>
        </section>
        <CapabilityExplorer />
        <section className={styles.architecture} aria-labelledby="architecture-title">
          <div className={styles.section}>
            <div>
              <p className={styles.eyebrow}>Laravel at the core</p>
              <h2 id="architecture-title">Your Laravel skills come with you.</h2>
              <p>Use Blade for views, Eloquent for data, and policies for access. When your site needs a new integration or a business rule, build it with the same Laravel tools your team already knows.</p>
              <Link className={styles.textLink} to="/jobic">Read how Jobic is built</Link>
            </div>
            <dl className={styles.layers}>
              <div><dt>Your application</dt><dd>Site design, custom modules, and integrations</dd></div>
              <div><dt>Jobic CMS</dt><dd>Admin workspace, content, and extension points</dd></div>
              <div><dt>JobMetric open source</dt><dd>Packages for workflows, permissions, translations, and more</dd></div>
              <div><dt>Laravel</dt><dd>The application framework beneath every layer</dd></div>
            </dl>
          </div>
        </section>
        <section className={styles.section} aria-labelledby="use-cases-title">
          <div className={styles.sectionIntro}>
            <p className={styles.eyebrow}>What you can build</p>
            <h2 id="use-cases-title">Start with a CMS. Shape it around your project.</h2>
            <p>Add the modules and integrations your project needs as it grows.</p>
          </div>
          <div className={styles.useCases}>
            {useCases.map(([title, text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}
          </div>
        </section>
        <section className={styles.closing} aria-labelledby="ecosystem-title">
          <div className={styles.section}>
            <p className={styles.eyebrow}>About JobMetric</p>
            <h2 id="ecosystem-title">Built with an open-source ecosystem.</h2>
            <p>JobMetric builds reusable Laravel packages for application development. Jobic brings them together in a CMS, and developers can use the same packages in their own projects.</p>
            <div className={styles.actions}>
              <Link className={styles.primary} to="/jobic">Get to know Jobic</Link>
              <Link className={styles.secondary} to="/packages/intro">Browse the packages</Link>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
