import Image from 'next/image';
import { FaExternalLinkAlt } from 'react-icons/fa';
import Badge from './Badge';
import { ProjectItem } from '@/app/props';

const ProjectCard = ({ title, description, part, label, stack, url, image }: ProjectItem) => {
  const text = (
    <>
      <h3 className="text-xl font-bold">
        {title}
        {url && <FaExternalLinkAlt aria-hidden className="ml-2.5 inline-block align-baseline text-sm text-accent" />}
      </h3>
      {label && <p className="mt-1 text-sm font-bold text-accent">{label}</p>}
      <p className="mt-3 max-w-[42rem] leading-relaxed text-muted">{description}</p>
      {part && (
        <p className="mt-2 max-w-[42rem] leading-relaxed text-muted">
          <span className="font-bold text-ink">My part:</span> {part}
        </p>
      )}
      {stack && (
        <div className="mt-5 flex flex-wrap gap-2">
          {stack.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      )}
    </>
  );

  // Internal work sits in a compact column; public projects get a full-width panel.
  if (label) return <article className="border-t-2 border-accent pt-4">{text}</article>;

  const panel = (
    <article className="overflow-hidden rounded-lg border border-line bg-surface md:flex">
      {image && (
        <div className="relative h-56 md:h-auto md:w-5/12 md:shrink-0">
          <Image
            src={image}
            alt={title}
            fill
            sizes="(min-width: 768px) 24rem, 100vw"
            className="object-cover object-top"
          />
        </div>
      )}
      <div className="p-6 md:p-8">{text}</div>
    </article>
  );

  if (!url) return <div className="md:col-span-3">{panel}</div>;

  return (
    <a
      target="_blank"
      rel="noopener noreferrer"
      href={url}
      className="block rounded-lg transition-shadow hover:shadow-lg md:col-span-3"
    >
      {panel}
    </a>
  );
};

export default ProjectCard;
