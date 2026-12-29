import { Source_Serif_4 } from "next/font/google";
import content from "../data/content.json";
import styles from "./resume.module.css";

const serif = Source_Serif_4({ subsets: ["latin"] });

export const metadata = {
    title: `${content.name} | ${content.title}`,
    description: content.profile,
};

function Section({ title, children }) {
    return (
        <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{title}</h2>
            {children}
        </section>
    );
}

function EntryHeader({ title, subtitle, period }) {
    return (
        <div className={styles.entryHeader}>
            <div>
                <h3 className={styles.entryTitle}>{title}</h3>
                <p className={styles.entrySubtitle}>{subtitle}</p>
            </div>
            {period && <p className={styles.period}>{period}</p>}
        </div>
    );
}

export default function ResumePage() {
    const { name, title, contact, profile, experience, projects, education, skills } = content;

    return (
        <main className={`${styles.page} ${serif.className}`}>
            <article className={styles.sheet}>
                <header className={styles.header}>
                    <h1 className={styles.name}>{name}</h1>
                    <p className={styles.jobTitle}>{title}</p>
                    <address className={styles.contact}>
                        <span>{contact.location}</span>
                        {contact.phone && <a href={`tel:${contact.phone.replaceAll(" ", "")}`}>{contact.phone}</a>}
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    </address>
                </header>

                <Section title="Profile">
                    <p>{profile}</p>
                </Section>

                <Section title="Experience">
                    {experience.map((job) => (
                        <div key={`${job.organisation}-${job.role}`} className={styles.entry}>
                            <EntryHeader title={job.role} subtitle={job.organisation} period={job.period} />
                            <ul className={styles.list}>
                                {job.points.map((point) => (
                                    <li key={point}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </Section>

                <Section title="Creative Projects">
                    <ul className={styles.list}>
                        {projects.map((project) => (
                            <li key={project.name}>
                                <strong>{project.name}:</strong> {project.description}
                            </li>
                        ))}
                    </ul>
                </Section>

                <Section title="Education">
                    {education.map((item) => (
                        <div key={item.degree} className={styles.entry}>
                            <EntryHeader title={item.degree} subtitle={item.institution} period={item.period} />
                            <p>{item.result}</p>
                        </div>
                    ))}
                </Section>

                <Section title="Skills">
                    <dl className={styles.skills}>
                        {skills.map((skill) => (
                            <div key={skill.label} className={styles.skill}>
                                <dt>{skill.label}</dt>
                                <dd>{skill.value}</dd>
                            </div>
                        ))}
                    </dl>
                </Section>
            </article>
        </main>
    );
}
