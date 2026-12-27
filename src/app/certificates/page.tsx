import type { Metadata } from 'next';
import { certificates } from './certificates';
import { SOCIAL_NETWORK_LINKS } from '../props';
import { garamond } from '../font';

export const metadata: Metadata = { title: 'Certificates' };

const Certificates = () => {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
      <h1 className={`text-5xl font-semibold lg:text-6xl ${garamond.className}`}>Certificates</h1>
      <p className="mt-4 text-lg text-muted">Here are some of my professional certificates.</p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((cert) => (
          <article key={cert.id} className="overflow-hidden rounded-lg border border-line bg-surface">
            <a href={cert.certificateUrl ?? cert.imageUrl} target="_blank" rel="noreferrer" aria-label={`View ${cert.title} Certificate`}>
              <img
                className="h-48 w-full border-b border-line object-cover"
                src={cert.imageUrl}
                alt={`${cert.title} Certificate`}
                loading="lazy"
              />
            </a>
            <div className="p-5">
              <h2 className="text-lg font-bold leading-snug">{cert.title}</h2>
              <p className="mt-2 text-muted">{cert.issuer}</p>
              <p className="text-muted">{cert.date}</p>
              <a
                href={cert.certificateUrl ?? cert.imageUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-block text-accent underline underline-offset-4"
              >
                View Certificate
              </a>
            </div>
          </article>
        ))}
      </div>

      <a
        href={SOCIAL_NETWORK_LINKS.linkedin}
        target="_blank"
        rel="noreferrer"
        className="mt-12 inline-block rounded-md bg-accent px-6 py-3 font-bold text-page transition-opacity hover:opacity-90"
      >
        More on LinkedIn
      </a>
    </section>
  );
};

export default Certificates;
