// app/sections/ProjectsSection.tsx
import { ExternalLink, Github, Brain, TrendingUp } from 'lucide-react';
import { Project } from '@/types';

const projects: Project[] = [
  {
    id: '1',
    title: 'AI Content Platform',
    description: 'SaaS platform generating SEO-optimized content using GPT-4 and custom AI models',
    techStack: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Stripe'],
    impact: 'Increased user engagement by 40%',
    aiFeature: 'GPT-4 integration with custom fine-tuning and automated content moderation',
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: '2',
    title: 'E-commerce Intelligence Suite',
    description: 'Real-time analytics dashboard with AI-powered product recommendations',
    techStack: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js'],
    impact: 'Boosted conversion rates by 25%',
    aiFeature: 'Machine learning recommendation engine with personalized suggestions',
    demoLink: '#',
    githubLink: '#',
  },
  {
    id: '3',
    title: 'Healthcare AI Assistant',
    description: 'Telemedicine platform with AI symptom checker and appointment scheduling',
    techStack: ['React Native', 'Laravel', 'MySQL', 'OpenAI'],
    impact: 'Reduced patient wait times by 60%',
    aiFeature: 'AI-powered symptom analysis with 95% accuracy rate',
    demoLink: '#',
    githubLink: '#',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-world applications showcasing AI integration and technical excellence
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-shadow duration-300"
            >
              <div className="grid lg:grid-cols-2 gap-8">
                {/* Left Column */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-900">
                      {project.title}
                    </h3>
                    <div className="px-3 py-1 bg-blue-100 text-blue-600 text-sm font-medium rounded-full">
                      AI-Powered
                    </div>
                  </div>
                  
                  <p className="text-gray-600 mb-6">
                    {project.description}
                  </p>
                  
                  <div className="mb-6">
                    <div className="text-sm font-medium text-gray-700 mb-2">Tech Stack:</div>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech: string) => (
                        <span
                          key={tech}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full" />
                      <span className="font-medium text-gray-900">{project.impact}</span>
                    </div>
                    <div className="flex gap-3">
                      {project.demoLink && (
                        <a
                          href={project.demoLink}
                          className="flex items-center gap-2 text-blue-600 hover:text-blue-700"
                        >
                          <ExternalLink className="w-4 h-4" />
                          <span className="text-sm">Live Demo</span>
                        </a>
                      )}
                      {project.githubLink && (
                        <a
                          href={project.githubLink}
                          className="flex items-center gap-2 text-gray-600 hover:text-gray-900"
                        >
                          <Github className="w-4 h-4" />
                          <span className="text-sm">Code</span>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
                
                {/* Right Column - AI Feature */}
                <div className="border-l border-gray-200 pl-8">
                  <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-500" />
                    AI Integration
                  </h4>
                  <p className="text-gray-600 mb-6">
                    {project.aiFeature}
                  </p>
                  
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                        <Brain className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Smart Automation</div>
                        <div className="text-sm text-gray-500">Reduces manual work by 70%</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center">
                        <TrendingUp className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <div className="font-medium text-gray-900">Performance Boost</div>
                        <div className="text-sm text-gray-500">40% faster processing</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}