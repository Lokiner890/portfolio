import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

import { Link, Text } from '@/components/ui';

const socials = [
  {
    name: 'LinkedIn',
    icon: FaLinkedin,
    href: 'https://www.linkedin.com/in/YOUR_PROFILE',
  },
  {
    name: 'GitHub',
    icon: FaGithub,
    href: 'https://github.com/YOUR_USERNAME',
  },
  {
    name: 'WhatsApp',
    icon: FaWhatsapp,
    href: 'https://wa.me/YOUR_NUMBER',
  },
  {
    name: 'Email',
    icon: MdEmail,
    href: 'mailto:your@email.com',
  },
];

export const SocialSection = () => {
  return (
    <section
      id="socials"
      className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-8 py-20"
    >
      <Text as="h2" size="xxxl" weight="semibold">
        My Socials
      </Text>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {socials.map(({ name, icon: Icon, href }) => (
          <Link
            key={name}
            href={href}
            target={name === 'Email' ? undefined : '_blank'}
            rel={name === 'Email' ? undefined : 'noopener noreferrer'}
            underline="none"
            className="group flex items-center justify-between rounded-xl border border-white/20 p-5 transition-all duration-300 hover:border-white/60 hover:bg-white/5"
          >
            <div className="flex items-center gap-3">
              <Icon className="text-2xl" />

              <Text as="span" weight="medium">
                {name}
              </Text>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
