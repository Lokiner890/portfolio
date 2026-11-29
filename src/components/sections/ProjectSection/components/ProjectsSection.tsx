import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';

import { Link, Text } from '@/components/ui';

export type ProjectsSectionProps = {
  content: ReactNode;
  position?: 'left' | 'right';
  number?: number;
  title: string;
  description: string;
  technologies: Array<string>;
  additionalInfo: string;
  link?: string;
};

export const ProjectsSection = ({
  content,
  position = 'left',
  number,
  title,
  description,
  technologies,
  additionalInfo,
  link,
}: ProjectsSectionProps) => {
  return (
    <section
      id="projects"
      className="mx-auto w-full max-w-[1440px] px-6 py-14 lg:px-12"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2">
        {content && position === 'right' && (
          <div className="lg:col-span-1">{content}</div>
        )}

        <div className="flex flex-col items-start gap-6">
          <Text as="span" size="sm" color="muted" weight="medium">
            FEATURED PROJECT / {String(number ?? 1).padStart(2, '0')}
          </Text>

          <Text as="h3" size="xxxl" weight="bold" className="leading-tight">
            {title}
          </Text>

          <Text size="lg" color="muted" className="max-w-xl" weight="semibold">
            {description}
          </Text>

          <div className="flex flex-wrap gap-2">
            {technologies.map(technology => (
              <Text
                as="span"
                key={technology}
                size="sm"
                className="rounded-full border border-white/20 px-4 py-2 text-white/80"
              >
                {technology}
              </Text>
            ))}
          </div>

          <Text size="sm" color="muted" weight="semibold">
            {additionalInfo}
          </Text>
          {link && (
            <Link
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              size="md"
              weight="medium"
              underline="always"
              className="gap-2"
            >
              View Live Project
              <ArrowUpRight size={18} />
            </Link>
          )}
        </div>

        {content && position === 'left' && (
          <div className="lg:col-span-1">{content}</div>
        )}
      </div>
    </section>
  );
};
