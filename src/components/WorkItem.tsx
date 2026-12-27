import { ExperienceItem } from '../app/props';
import Badge from './Badge';

const WorkItem = ({ time, company, companyURL, title, list, stack }: ExperienceItem) => {
  return (
    <article>
      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
        <h3 className="text-xl font-bold">
          <a
            target="_blank"
            href={companyURL}
            rel="noopener noreferrer"
            className="underline decoration-line decoration-2 underline-offset-4 transition-colors hover:text-accent hover:decoration-accent"
          >
            {company}
          </a>
        </h3>
        <p className="mt-1 text-muted sm:mt-0">{time}</p>
      </div>
      <p className="mt-1">{title}</p>

      <ul className="mt-4 max-w-[46rem] list-disc space-y-2 pl-5 leading-relaxed marker:text-accent">
        {list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>

      {stack && (
        <div className="mt-5 flex flex-wrap gap-2">
          {stack.map((item) => (
            <Badge key={item}>{item}</Badge>
          ))}
        </div>
      )}
    </article>
  );
};

export default WorkItem;
