// app/page.tsx
import { Metadata } from 'next';
import HeroSection from './sections/HeroSection';
import StatsSection from './sections/StatsSection';
import SkillsSection from './sections/SkillsSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import ExperienceSection from './sections/ExperienceSection';
import TestimonialsSection from './sections/TestimonialsSection';
import CTASection from './sections/CTASection';
import FiverrProfileSection from './sections/FiverrProfileSection';
import FiverrReviewsSection from './sections/FiverrReviewsSection';

export const metadata: Metadata = {
  title: 'Md. Joynal Abedin | AI-Powered Full-Stack Engineer',
  description: 'Senior Full-Stack & AI Solutions Engineer with 5+ years experience. Expert in React, Next.js, Node.js, Laravel, OpenAI API, and AI integration. Fiverr Top Rated developer.',
  keywords: [
    'Full-Stack Developer',
    'AI Engineer',
    'React Developer',
    'Next.js Developer',
    'Node.js Developer',
    'Laravel Developer',
    'AI Integration',
    'Freelance Developer Bangladesh',
    'Fiverr Top Rated',
    'Web Development',
    'Mobile App Development',
    'OpenAI API',
    'LangChain',
    'ChatGPT Integration'
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://joynal.dev',
    title: 'Md. Joynal Abedin | AI-Powered Full-Stack Engineer',
    description: 'Bridging traditional development excellence with cutting-edge AI integration.',
    siteName: 'Joynal Abedin Portfolio',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Md. Joynal Abedin - AI & Full-Stack Developer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Md. Joynal Abedin | AI-Powered Full-Stack Engineer',
    description: 'Senior Full-Stack & AI Solutions Engineer with 5+ years experience.',
    images: ['/og-image.png'],
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <FiverrProfileSection />
      <FiverrReviewsSection/>
      <SkillsSection />
      <StatsSection />
      <ServicesSection />
      <ProjectsSection />
      <ExperienceSection />
      <TestimonialsSection />
      <CTASection />
      
      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Md. Joynal Abedin",
            "url": "https://joynal.dev",
            "jobTitle": "Senior Full-Stack & AI Solutions Engineer",
            "description": "AI-Powered Full-Stack Developer with 5+ years experience",
            "email": "hello@joynal.dev",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Dhaka",
              "addressCountry": "Bangladesh"
            },
            "knowsAbout": [
              "React", "Next.js", "Node.js", "Laravel", "OpenAI API",
              "AI Integration", "Web Development", "Mobile App Development"
            ]
          })
        }}
      />
    </main>
  );
}