import AboutSection from '@/components/about';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Me - My Portfolio',
  description: 'Learn more about my experience and mission as a web developer.',
};

export default function AboutPage() {
  return (
    <div className="flex-grow">
      <AboutSection />
    </div>
  );
}
