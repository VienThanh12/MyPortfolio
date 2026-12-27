import { skillGroups } from '@/app/props';

const Stacks = () => {
  return (
    <dl className="divide-y divide-line">
      {skillGroups.map(({ name, items }) => (
        <div key={name} className="py-4 first:pt-0 last:pb-0 sm:grid sm:grid-cols-[9rem_1fr] sm:gap-x-6">
          <dt className="font-bold">{name}</dt>
          <dd className="mt-1 leading-relaxed sm:mt-0">{items.join(', ')}</dd>
        </div>
      ))}
    </dl>
  );
};

export default Stacks;
