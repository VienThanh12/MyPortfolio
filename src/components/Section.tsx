import { ReactNode } from 'react';
import { garamond } from '@/app/font';

interface SectionProps {
  id?: string;
  title: string;
  children: ReactNode;
}

const Section = ({ id, title, children }: SectionProps) => {
  return (
    <section
      id={id}
      className="scroll-mt-16 border-t border-line py-12 first:border-t-0 lg:grid lg:grid-cols-[14rem_1fr] lg:gap-x-12 lg:py-14"
    >
      <h2 className={`mb-6 text-3xl font-semibold leading-tight lg:-mt-1 lg:mb-0 ${garamond.className}`}>{title}</h2>
      <div>{children}</div>
    </section>
  );
};

export default Section;
