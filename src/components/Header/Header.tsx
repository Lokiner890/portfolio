import { Link } from '../ui';

const navigation = [
  { label: 'About Me', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'My Socials', href: '#socials' },
  { label: 'Contact Me', href: '#contact' },
];

export const Header = () => {
  return (
    <header className="flex w-full items-center justify-around px-8 py-6">
      {navigation.map(({ label, href }) => (
        <Link key={href} href={href} className="text-xl font-semibold">
          {label}
        </Link>
      ))}
    </header>
  );
};
