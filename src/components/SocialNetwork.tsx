import { SOCIAL_NETWORK_LINKS, SocialNetworkType } from '@/app/props';
import { IconType } from 'react-icons';
import { FaLinkedin, FaGithub } from 'react-icons/fa';

const socialIcons: Record<SocialNetworkType, { label: string; Icon: IconType }> = {
  linkedin: { label: 'LinkedIn', Icon: FaLinkedin },
  github: { label: 'GitHub', Icon: FaGithub },
};

export const SocialNetworkIcons = ({ size = 28 }: { size?: number }) => {
  return (
    <div className="flex items-center gap-4">
      {Object.entries(socialIcons).map(([key, { label, Icon }]) => (
        <a
          key={key}
          title={label}
          target="_blank"
          rel="noopener noreferrer"
          href={SOCIAL_NETWORK_LINKS[key as SocialNetworkType]}
          className="transition-opacity hover:opacity-70"
        >
          <Icon size={size} />
        </a>
      ))}
    </div>
  );
};
