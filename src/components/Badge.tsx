import { ReactNode } from 'react';

const Badge = ({ children }: { children: ReactNode }) => {
  return (
    <span className="rounded border border-line bg-page px-2.5 py-1 text-sm leading-snug text-muted">
      {children}
    </span>
  );
};

export default Badge;
