import Image from 'next/image';
import { PROFILE, SOCIAL_NETWORK_LINKS } from '@/app/props';
import { garamond } from '@/app/font';

const outlineButton =
  'rounded-md border border-on-band/40 px-5 py-2.5 transition-colors hover:border-on-band hover:bg-on-band/10';

const Hero = () => {
  return (
    <section className="bg-band text-on-band">
      <div className="mx-auto max-w-6xl md:flex md:items-center md:justify-between md:gap-10 md:px-6">
        <div className="px-6 py-14 md:px-0">
          <h1 className={`text-5xl font-semibold leading-none lg:text-7xl ${garamond.className}`}>
            {PROFILE.name}
          </h1>
          <p className="mt-6 max-w-[27ch] text-xl leading-snug lg:text-[1.75rem]">{PROFILE.headline}</p>
          <p className="mt-4 text-on-band/70">{PROFILE.location}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="rounded-md bg-on-band px-5 py-2.5 font-bold text-band transition-colors hover:bg-on-band/85"
            >
              Email me
            </a>
            <a href={SOCIAL_NETWORK_LINKS.linkedin} target="_blank" rel="noopener noreferrer" className={outlineButton}>
              LinkedIn
            </a>
            <a href={SOCIAL_NETWORK_LINKS.github} target="_blank" rel="noopener noreferrer" className={outlineButton}>
              GitHub
            </a>
          </div>
        </div>
        <Image
          src="/profile_photo.jpg"
          alt={PROFILE.name}
          width={700}
          height={1000}
          priority
          sizes="(min-width: 1024px) 26rem, (min-width: 768px) 20rem, 100vw"
          className="aspect-square max-h-[30rem] w-full object-cover object-top md:aspect-auto md:h-[30rem] md:w-80 lg:w-[26rem]"
        />
      </div>
    </section>
  );
};

export default Hero;
