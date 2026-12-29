import { Mali } from "next/font/google";
import Link from "next/link";
import content from "./data/content.json";
import Oneko from "./oneko";
import styles from "./home.module.css";

const mali = Mali({ subsets: ["latin", "thai"], weight: ["500", "700"] });

export const metadata = {
  title: `${content.name} | ${content.title}`,
  description: content.profile,
};

/* A little video player with a face. */
function PlayerFace() {
  return (
    <svg className={styles.face} viewBox="0 0 320 300" aria-hidden="true">
      <rect x="10" y="10" width="300" height="280" rx="64" fill="#243CE8" />
      <g className={styles.eyes} fill="#FFFFFF">
        <ellipse cx="112" cy="112" rx="13" ry="19" />
        <ellipse cx="208" cy="112" rx="13" ry="19" />
      </g>
      <circle cx="76" cy="150" r="15" fill="#FDC0FD" />
      <circle cx="244" cy="150" r="15" fill="#FDC0FD" />
      <path
        d="M134 148 Q160 180 186 148"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="9"
        strokeLinecap="round"
      />
      <path
        d="M62 220 v28 l23 -14 z"
        fill="#FFFFFF"
        stroke="#FFFFFF"
        strokeWidth="5"
        strokeLinejoin="round"
      />
      <g strokeWidth="9" strokeLinecap="round">
        <path d="M108 234 H256" stroke="#FFFFFF" />
        <path d="M108 234 H172" stroke="#FDC0FD" />
      </g>
      <circle cx="172" cy="234" r="12" fill="#FDC0FD" />
    </svg>
  );
}

export default function HomePage() {
  const { name, title, contact, profile, experience, projects } = content;

  return (
    <main className={`${styles.page} ${mali.className}`}>
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <div>
            <h1 className={styles.name}>{name}</h1>
            <p className={styles.jobTitle}>{title}</p>
            <p className={styles.profile}>{profile}</p>
            <div className={styles.actions}>
              <Link href="/resume" className={styles.button}>
                View resume
              </Link>
              <a href={`mailto:${contact.email}`} className={styles.textLink}>
                Email me
              </a>
            </div>
          </div>
          <PlayerFace />
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.heading}>Things I made</h2>
        <ul className={styles.projects}>
          {projects.map((project) => (
            <li key={project.name} className={styles.project}>
              <h3 className={styles.itemTitle}>{project.name}</h3>
              <p>{project.description}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={`${styles.section} ${styles.work}`}>
        <h2 className={styles.heading}>Where I’ve worked</h2>
        <ul>
          {experience.map((job) => (
            <li key={`${job.organisation}-${job.role}`} className={styles.job}>
              <div>
                <h3 className={styles.itemTitle}>{job.role}</h3>
                <p>{job.organisation}</p>
              </div>
              {job.period && <p>{job.period}</p>}
            </li>
          ))}
        </ul>
      </section>

      <footer className={styles.footer}>
        <h2 className={styles.heading}>Say hello</h2>
        <a href={`mailto:${contact.email}`} className={styles.email}>
          {contact.email}
        </a>
        <p>{contact.location}</p>
      </footer>

      <Oneko />
    </main>
  );
}
