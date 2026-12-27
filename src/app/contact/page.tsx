import type { Metadata } from 'next';
import { SocialNetworkIcons } from '@/components/SocialNetwork';
import { garamond } from '../font';
import { PROFILE } from '../props';

export const metadata: Metadata = { title: 'Contact' };

const Contact = () => {
  return (
    <div className="mx-auto max-w-6xl px-6 py-14 lg:py-20">
      <h1 className={`text-5xl font-semibold lg:text-6xl ${garamond.className}`}>Contact</h1>
      <div className="mt-6 max-w-[42rem] space-y-5 text-lg leading-relaxed">
        <p className="text-xl font-bold">Let’s work together or just connect!</p>
        <p>
          Have a project in mind, or just want to say hi? Feel free to reach out. I’m always open to
          new opportunities, collaborations, or simply connecting with like-minded professionals.
        </p>
        <p>
          You can drop me an email at{' '}
          <a
            className="font-bold text-accent underline underline-offset-4"
            href={`mailto:${PROFILE.email}`}
          >
            {PROFILE.email}
          </a>
          , or find me on my social channels below. I’ll do my best to get back to you as soon as
          possible!
        </p>
        <SocialNetworkIcons />
      </div>
    </div>
  );
};

export default Contact;
