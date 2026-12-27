import Link from 'next/link';
import dayjs from 'dayjs';
import { PROFILE } from '@/app/props';
import { SocialNetworkIcons } from '../SocialNetwork';

const linkClass = 'transition-colors hover:text-on-band';

const Footer = () => {
  return (
    <footer className="bg-band text-on-band/70">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 border-t border-on-band/20 py-8 text-sm md:flex-row md:items-center md:justify-between">
          <p>
            © {dayjs().year()} <span className="font-bold text-on-band">{PROFILE.name}</span>. All rights reserved.
          </p>
          <nav className="flex flex-wrap gap-x-6 gap-y-2">
            <Link href="/#top" className={linkClass}>Home</Link>
            <Link href="/#projects" className={linkClass}>Projects</Link>
            <Link href="/certificates" className={linkClass}>Certificates</Link>
            <Link href="/contact" className={linkClass}>Contact</Link>
          </nav>
          <SocialNetworkIcons size={22} />
        </div>
      </div>
    </footer>
  );
};

export default Footer;
