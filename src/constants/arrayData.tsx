import {
  CoursinityPreview,
  KrytterTable,
  MobileAppsPreview,
  RealEstateChart,
  RoomPlannerPreview,
} from '@/components/sections/ProjectSection/components';
import { ProjectsSectionProps } from '@/components/sections/ProjectSection/components/ProjectsSection';

export const PROJECTS_INFO: Array<ProjectsSectionProps> = [
  {
    content: <RoomPlannerPreview />,
    position: 'left',
    title: '3D Room Planner',
    description:
      'An interactive 2D/3D room planner developed for one of Ukraine’s largest furniture retailers, allowing customers to design their rooms, arrange furniture, visualize interiors in real time, and purchase products directly from the platform.',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'Three.js',
      'React Three Fiber',
      'GSAP',
      'Tailwind CSS',
    ],
    additionalInfo:
      'Built the entire frontend architecture and core editor functionality from scratch. Reduced scene interaction delays by approximately 66%, from 6 seconds to 2 seconds. Reduced duplicated editor logic by around 30% through reusable modules.',
    link: 'https://constructor.yasen.ua/en/scene',
  },
  {
    content: <CoursinityPreview />,
    position: 'right',
    title: 'Coursinity',
    description:
      'An animation-rich corporate website for a Saudi Arabian educational platform offering professional online courses, customized training programs, and digital learning solutions for individuals and organizations.',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'GSAP',
      'Lottie',
      'Tailwind CSS',
      'Radix UI',
      'Next-intl',
      'React Hook Form',
      'Zod',
    ],
    additionalInfo:
      'Developed the frontend with complex scroll-based animations and interactive UI elements. Implemented responsive layouts with English and Arabic localization. Integrated HubSpot lead collection and implemented SEO improvements.',
    link: 'https://coursinity.com/en',
  },
  {
    content: <RealEstateChart />,
    position: 'left',
    title: 'Offerwell',
    description:
      'A comprehensive real estate platform based in Buffalo, New York, designed to help real estate agents and brokerages manage property listings, purchase offers, transactions, and market analytics within a single digital workspace.',
    technologies: [
      'React',
      'Next.js',
      'TypeScript',
      'React Query',
      'Redux-Saga',
      'Recharts',
      'Chart.js',
      'Styled Components',
      'Tailwind CSS',
      'Radix UI',
      'REST API',
    ],
    additionalInfo:
      'Integrated a complex legacy real estate API containing 400–600 fields per object. Developed a dynamic form system with conditional validation and adaptable business logic. Designed a flexible frontend architecture that supported multiple major product redesigns without extensive rewrites.',
    link: 'https://www.offerwell.com/',
  },
  {
    content: <KrytterTable />,
    position: 'right',
    title: 'Krytter',
    description:
      'A business management platform designed for hunting guides and outfitters, helping companies manage reservations, customers, payments, documents, and daily operations through a centralized digital system.',
    technologies: ['React', 'TypeScript', 'REST API', 'Design Systems'],
    additionalInfo:
      'Improved document loading performance by approximately 20%. Reduced the number of UI components by around 20–30% through consolidation and reuse. Simplified the design system architecture to accelerate future development and interface updates.',
    link: 'https://app.krytter.com/auth/sign-in',
  },
  {
    content: <MobileAppsPreview />,
    position: 'left',
    title: 'React Native Applications',
    description:
      'A collection of cross-platform mobile applications developed for different business industries, including a recruitment platform for a restaurant chain and an application supporting energy trading operations.',
    technologies: [
      'React Native',
      'React',
      'TypeScript',
      'Redux',
      'REST API',
      'Git',
    ],
    additionalInfo:
      'Developed mobile interfaces, authentication flows, navigation, and API integrations. Improved application responsiveness by approximately 4×, reducing interaction delays from 4 seconds to 1 second. Optimized API data processing by around 30% in collaboration with backend engineers.',
  },
];
