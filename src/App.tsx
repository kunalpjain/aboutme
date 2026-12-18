import { useState } from 'react';
import Signal from './Signal';

const github = 'https://github.com/kunalpjain';
const linkedin = 'https://www.linkedin.com/in/kunalpjain/';
const email = 'jainpkunal@gmail.com';
const notebook = github + '/pyspark-transformation-testing-demo';
const projects = [
  {
    title: 'CDC-Cache',
    repo: 'cdc-cache',
    stack: 'Go · Kafka · Redis · Trino',
    summary:
      'When a source table changes, which cached queries should expire? This prototype uses database change events to answer that question.',
  },
  {
    title: 'XCom Inspector',
    repo: 'airflow-xcom-inspector',
    stack: 'Apache Airflow · CLI',
    summary:
      'Compare the data passed between Airflow tasks across runs to spot changes in structure, size and values.',
  },
  {
    title: 'Kafka Topic Profiler',
    repo: 'kafka-topic-profiler',
    stack: 'Kafka · JSON · Avro',
    summary:
      'Sample a Kafka topic to see which fields arrive, how often they’re missing and how large the messages are.',
  },
];
const talks = [
  {
    date: 'Nov 21',
    venue: 'Global Data & AI',
    topic: 'Data-Pipeline Evals for Reliable AI Systems',
    format: 'Technical talk',
  },
  {
    date: 'Oct 19',
    venue: 'SEDE',
    topic:
      'Multi-Layer Testing Framework for Modern Data Pipelines: Defect-Driven Layer Definitions and CI/CD Enforcement Patterns',
    format: 'Paper presentation',
  },
  {
    date: 'Oct 14',
    venue: 'IEEE IC2E',
    topic: 'CDC-Cache: CDC-Triggered Precise Cache Invalidation for Distributed OLAP Engines',
    format: 'Paper presentation',
    url: github + '/cdc-cache',
    label: 'Code',
  },
  {
    date: 'Aug 07',
    venue: 'DEF CON 34 · AI Village',
    topic: 'Poison In, Poison Out: CDC-Aware Containment for RAG and Agent Memory',
    format: 'Research poster',
    url: 'https://aivillage.org/posters/poison-in-poison-out-cdc-aware-containment-for-rag-and-agent-memory/',
    label: 'Poster',
    poster: true,
  },
  {
    date: 'Jul 22',
    venue: 'Seattle Spark + AI',
    topic: 'Testing PySpark Transformations Before Bad Data Reaches Production',
    format: 'Technical talk',
    url: notebook,
    label: 'Notebook',
  },
  {
    date: 'Apr',
    venue: 'STAREAST',
    topic: 'Testing batch and streaming data pipelines',
    format: 'Technical talk',
  },
];
const articles = [
  [
    'The Accidental Data Engineer: A Backend Developer’s Guide to Big Data',
    'Medium',
    'https://medium.com/@qlapon/3fa9c0517dee',
  ],
  [
    'My experience as an engineer at Myntra',
    'Unstop',
    'https://unstop.com/blog/employee-experience-with-myntra-a-place-worth-living-your-dreams-by-kunal-jain-from-bits-pilani',
  ],
];
const reads = [
  ['How Uber scaled Cassandra', 'https://blog.bytebytego.com/p/how-uber-scaled-cassandra-for-tens'],
  [
    'Inside Notion’s database architecture',
    'https://blog.bytebytego.com/p/storing-200-billion-entities-notions',
  ],
  [
    'How Netflix orchestrates millions of workflows',
    'https://blog.bytebytego.com/p/how-netflix-orchestrates-millions',
  ],
  [
    'How Slack supports billions of daily messages',
    'https://blog.bytebytego.com/p/how-slack-supports-billions-of-daily',
  ],
  ['Uber’s Redis cache', 'https://blog.bytebytego.com/p/ep131-how-uber-served-40-million'],
  [
    'Distributed caching patterns',
    'https://blog.bytebytego.com/p/distributed-caching-the-secret-to',
  ],
];
function ExternalLink({ href, className, children }: {
  href: string;
  className?: string;
  children: React.ReactNode;
}) {
  if (!href.startsWith('https://')) throw new Error('External links must use HTTPS');
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function Arrow({ down = false }: { down?: boolean }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={down ? 'M12 4v16m-7-7 7 7 7-7' : 'M5 19 19 5M6 5h13v13'} />
    </svg>
  );
}
function ProjectArt({ index }: { index: number }) {
  return (
    <svg className={'art art' + index} aria-hidden="true" viewBox="0 0 360 188" fill="none">
      <defs>
        <linearGradient id={'ink' + index} x2="0.85" y2="1">
          <stop stopColor="currentColor" stopOpacity=".08" />
          <stop offset=".55" stopColor="currentColor" stopOpacity=".42" />
          <stop offset="1" stopColor="currentColor" stopOpacity=".93" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" strokeWidth=".85" fill={'url(#ink' + index + ')'}>
        {index === 0 &&
          [0, 1, 2, 3, 4].map((i) => (
            <path
              key={i}
              transform={'translate(0 ' + -i * 18 + ')'}
              d="M110 126 Q104 130 110 134 L173 166 Q180 169 187 166 L250 134 Q256 130 250 126 L187 94 Q180 91 173 94Z"
            />
          ))}
        {index === 1 &&
          Array.from({ length: 11 }, (_, i) => (
            <rect
              key={i}
              x="-34"
              y="-44"
              width="68"
              height="88"
              rx="9"
              transform={
                'translate(' + (121 + i * 11.8) + ' ' + (109 - i * 3) + ') skewY(-25) scale(.82 1)'
              }
            />
          ))}
        {index === 2 &&
          Array.from({ length: 31 }, (_, i) => {
            const h =
              14 + 104 * Math.pow(Math.sin(i * 0.255), 2) * (0.7 + 0.3 * Math.cos(i * 0.48));
            return (
              <rect
                key={i}
                x={89 + 6 * i}
                y={94 - h / 2 - 11 * Math.cos(i / 3)}
                width="3.7"
                height={h}
                rx="1.85"
              />
            );
          })}
      </g>
    </svg>
  );
}
function App() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <header
        onKeyDown={(e) => {
          if (e.key === 'Escape') setOpen(false);
        }}
      >
        <div className="wrap nav">
          <a
            href="#main"
            aria-label="Kunal Jain, home"
            className="brand"
            onClick={() => setOpen(false)}
          >
            <img src="/kunal_jain.jpeg" alt="" width="38" height="38" /> Kunal Jain
          </a>
          <nav id="sections" className={open ? 'open' : ''} onClick={() => setOpen(false)}>
            <a href="#work">Work</a>
            <a href="#conferences">Conferences</a>
            <a href="#about">About</a>
            <a href="#writing">Writing</a>
          </nav>
          <a className="pill" href={'mailto:' + email}>
            Get in touch <Arrow />
          </a>
          <button
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="sections"
            onClick={() => setOpen(!open)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <main id="main" onClick={() => setOpen(false)}>
        <div className="wrap hero">
          <div className="intro">
            <h1>
              Kunal Jain<span>.</span>
            </h1>
            <p className="role">Software Engineer III at Adobe</p>
            <p className="bio">
              I build distributed data systems that detect anomalies in real time, help prevent
              fraud and model how people use products.
            </p>
            <div className="actions">
              <a href="#work" className="pill">
                Explore my work <Arrow down />
              </a>
              <ExternalLink href={github}>
                GitHub <Arrow />
              </ExternalLink>
              <ExternalLink href={linkedin}>
                LinkedIn <Arrow />
              </ExternalLink>
            </div>
          </div>
          <Signal />
        </div>
        <div className="wash">
          <section className="wrap" id="work">
            <div className="heading">
              <h2>Selected work</h2>
              <ExternalLink href={github + '?tab=repositories'}>
                All repositories <Arrow />
              </ExternalLink>
            </div>
            <div className="cards">
              {projects.map((p, i) => (
                <ExternalLink key={p.repo} className="card" href={github + '/' + p.repo}>
                  <ProjectArt index={i} />
                  <div>
                    <h3>
                      {p.title} <Arrow />
                    </h3>
                    <p>{p.summary}</p>
                    <small>{p.stack}</small>
                  </div>
                </ExternalLink>
              ))}
            </div>
            <aside id="experience">
              <h3>At Adobe</h3>
              <div>
                <p>
                  I build distributed systems that process data to help teams detect fraud and
                  manage risk. I also work on a platform that flags anomalies in real time. For
                  growth and retention teams, I develop churn and propensity models.
                </p>
                <p>
                  Earlier, I built data pipelines for commerce and identity analytics using PySpark,
                  Databricks and Airflow.
                </p>
              </div>
            </aside>
          </section>
        </div>
        <section className="wrap" id="conferences">
          <div className="heading">
            <h2>Conferences</h2>
            <span>2026</span>
          </div>
          <ul>
            {talks.map((t) => (
              <li className="event" key={t.venue}>
                <span className="date">{t.date}</span>
                <div>
                  <h3>
                    {t.venue}{' '}
                    <span className={t.poster ? 'badge poster' : 'badge'}>
                      {!t.poster && (
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          aria-hidden="true"
                        >
                          <rect x="6" y="1" width="4" height="8" rx="2" />
                          <path d="M3 6v1a5 5 0 0 0 10 0V6M8 12v3" />
                        </svg>
                      )}
                      {t.poster ? 'Poster' : 'Speaker'}
                    </span>
                  </h3>
                  <p>{t.topic}</p>
                </div>
                <div className="resource">
                  {t.url ? (
                    <ExternalLink href={t.url}>
                      {t.label} <Arrow />
                    </ExternalLink>
                  ) : (
                    t.format
                  )}
                </div>
              </li>
            ))}
          </ul>
        </section>
        <div className="wash">
          <section className="wrap about" id="about">
            <figure>
              <img
                loading="lazy"
                alt="Kunal Jain at a Bay Area overlook"
                src="/kunal_jain.jpeg"
                width="937"
                height="946"
              />
            </figure>
            <div>
              <h2>About me</h2>
              <p>
                I’m based in San Jose, California. A question I keep coming back to is how a system
                can run successfully and still give the wrong answer. It’s what draws me to testing
                data pipelines and studying cache consistency.
              </p>
              <p>
                I’m also independently researching how engineers decide which undocumented business
                rules to preserve when migrating Java applications.
              </p>
              <p>
                Away from the keyboard, I like cooking with my wife, hiking California trails and
                building furniture.
              </p>
              <details>
                <summary>Earlier experience</summary>
                <p>
                  <strong>Adobe · 2024</strong>
                  <br />I built pipelines for daily active user metrics on the Identity Platform
                  before moving to commerce data.
                </p>
                <p>
                  <strong>Linden Evenings · 2023</strong>
                  <br />I led a team that took a React and Spring Boot platform from design to
                  production on AWS.
                </p>
                <p>
                  <strong>Myntra · 2020–2022</strong>
                  <br />I built a service that calibrated RFID scanners, reducing scan errors from
                  8% to below 0.5%. I also deployed Java and Go services on Kubernetes.
                </p>
              </details>
              <details id="education">
                <summary>Education</summary>
                <p>Carnegie Mellon University · Master of Software Engineering, 2023</p>
                <p>BITS Pilani · BE, Computer Science, 2020</p>
              </details>
              <details id="recommendation">
                <summary>Recommendation</summary>
                <blockquote>
                  “Kunal is a rare engineer who combines technical depth with strong ownership and a
                  focus on outcomes - he's an exceptional talent.”
                </blockquote>
                <p>Christian Elgart · Sr. Director, Engineering, Identity Services at Adobe</p>
                <ExternalLink href={linkedin}>
                  LinkedIn <Arrow />
                </ExternalLink>
              </details>
            </div>
          </section>
        </div>
        <section className="wrap" id="writing">
          <h2 id="my-articles">Writing</h2>
          {articles.map(([title, site, url]) => (
            <ExternalLink className="essay" key={title} href={url}>
              <strong>{title}</strong>
              <span>
                {site} <Arrow />
              </span>
            </ExternalLink>
          ))}
          <details id="articles">
            <summary>On my reading list</summary>
            {reads.map(([title, url]) => (
              <ExternalLink className="read" key={title} href={url}>
                {title}
                <Arrow />
              </ExternalLink>
            ))}
          </details>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <h2>Get in touch</h2>
          <p>For engineering conversations, research or speaking invitations.</p>
          <a className="email" href={'mailto:' + email}>
            {email} <Arrow />
          </a>
          <div className="end">
            <span>© Kunal Jain</span>
            <ExternalLink href={github}>GitHub</ExternalLink>
            <ExternalLink href={linkedin}>LinkedIn</ExternalLink>
            <a href="#main">Back to top ↑</a>
          </div>
        </div>
      </footer>
    </>
  );
}
export default App;
