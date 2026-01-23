// app/sections/ExperienceSection.tsx
import { CheckCircle, Briefcase } from 'lucide-react';
import { Experience } from '@/types';

const experiences: Experience[] = [
  {
    id: '1',
    year: '2023 - Present',
    title: 'Senior Full-Stack & AI Engineer',
    company: 'Freelance / Fiverr Top Rated',
    description: 'Leading AI integration projects for international clients with measurable results',
    achievements: [
      'Top Rated status on Fiverr',
      '50+ AI-powered projects delivered',
      '95% client satisfaction rate',
      'Specialized in OpenAI API integration',
    ],
  },
  {
    id: '2',
    year: '2021 - 2023',
    title: 'Full-Stack Developer',
    company: 'Various Tech Startups',
    description: 'Built scalable web applications and mobile apps for growing businesses',
    achievements: [
      '20+ web applications launched',
      'React Native mobile apps development',
      'Real-time features implementation',
      'Database optimization and scaling',
    ],
  },
  {
    id: '3',
    year: '2019 - 2021',
    title: 'Web Developer',
    company: 'Local & International Clients',
    description: 'Started freelancing career with focus on quality and client satisfaction',
    achievements: [
      '100+ websites built and deployed',
      'First AI integration project success',
      '5-star ratings across platforms',
      'Established long-term client relationships',
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Professional Journey
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            5+ years of delivering exceptional results for clients worldwide
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />

            {/* Timeline items */}
            {experiences.map((exp, index) => (
              <div key={exp.id} className="relative pl-20 pb-12 last:pb-0">
                <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full border-4 border-white shadow-lg" />
                
                <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium">
                      {exp.year}
                    </span>
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-gray-400" />
                      <h3 className="text-xl font-bold text-gray-900">
                        {exp.title}
                      </h3>
                    </div>
                  </div>
                  
                  <div className="text-gray-600 font-medium mb-3">
                    {exp.company}
                  </div>
                  
                  <p className="text-gray-600 mb-4">
                    {exp.description}
                  </p>
                  
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement: string, idx: number) => (
                      <li key={idx} className="flex items-start gap-2 text-gray-700">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}