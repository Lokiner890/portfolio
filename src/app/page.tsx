import {
  ContactSection,
  Header,
  HeroSection,
  ProjectSection,
  SocialSection,
} from '@/components';

export default function HomePage() {
  return (
    <main
      className="bg-[#161616] flex flex-col items-center"
      data-testid="home-page"
    >
      <Header />
      <HeroSection />
      <ProjectSection />
      <SocialSection />
      <ContactSection />
    </main>
  );
}
