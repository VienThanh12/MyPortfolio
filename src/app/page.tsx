import {
  PROFILE,
  SOCIAL_NETWORK_LINKS,
  certificationsAndAwards,
  education,
  experienceProps,
  personalProjects,
} from './props';
import Hero from '@/components/Hero';
import ProjectCard from '@/components/ProjectCard';
import Section from '@/components/Section';
import Stacks from '@/components/Stacks';
import WorkItem from '@/components/WorkItem';

const contactLink = 'underline decoration-on-band/40 underline-offset-8 transition-colors hover:decoration-on-band';

export default function Home() {
  return (
    <>
      <Hero />

      <div className="mx-auto max-w-6xl px-6">
        <Section title="About">
          <div className="max-w-[46rem] space-y-4 text-xl leading-relaxed">
            {PROFILE.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Section>

        <Section title="Experience">
          <div className="space-y-14">
            {experienceProps.map((item) => (
              <WorkItem key={item.company} {...item} />
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-x-8 gap-y-10 md:grid-cols-3">
            {personalProjects.map((item) => (
              <ProjectCard key={item.title} {...item} />
            ))}
          </div>
        </Section>

        <Section title="Skills">
          <Stacks />
        </Section>

        <Section title="Education">
          <div className="grid gap-10 md:grid-cols-2">
            {education.map(({ school, degree, time, grade, note, thesis }) => (
              <article key={school}>
                <h3 className="text-xl font-bold">{degree}</h3>
                <p className="mt-1">{school}</p>
                <p className="mt-1 text-muted">{time}</p>
                <p className="mt-4">
                  <span className="font-bold">Grade:</span> {grade}
                </p>
                <p className="mt-1">{note}</p>
                {thesis && <p className="mt-1 text-muted">&ldquo;{thesis}&rdquo;</p>}
              </article>
            ))}
          </div>
        </Section>

        <Section title="Certifications and awards">
          <ul className="divide-y divide-line">
            {certificationsAndAwards.map(({ title, detail }) => (
              <li
                key={title}
                className="flex flex-col py-4 first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6"
              >
                <span className="font-bold">{title}</span>
                <span className="text-muted">{detail}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>

      <div className="bg-band text-on-band">
        <div className="mx-auto max-w-6xl px-6">
          <Section title="Contact">
            <a href={`mailto:${PROFILE.email}`} className={`text-2xl sm:text-4xl ${contactLink}`}>
              {PROFILE.email}
            </a>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 text-lg">
              <a href={SOCIAL_NETWORK_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={contactLink}>
                LinkedIn
              </a>
              <a href={SOCIAL_NETWORK_LINKS.github} target="_blank" rel="noopener noreferrer" className={contactLink}>
                GitHub
              </a>
              <span className="text-on-band/70">{PROFILE.location}</span>
            </div>
          </Section>
        </div>
      </div>
    </>
  );
}
