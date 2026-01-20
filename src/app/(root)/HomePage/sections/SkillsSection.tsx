// app/components/ProjectsSection.tsx
import { motion } from 'framer-motion';
import { ExternalLink, Github, TrendingUp, Zap } from 'lucide-react';

const projects = [
  {
    title: 'AI Content Platform',
    description: 'A SaaS platform that generates SEO-optimized content using GPT-4 and custom AI models',
    tech: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Stripe'],
    impact: 'Increased user engagement by 40%',
    demoLink: '#',
    githubLink: '#',
    aiFeature: 'GPT-4 integration with custom fine-tuning',
  },
  {
    title: 'E-commerce Intelligence Suite',
    description: 'Real-time analytics dashboard with AI-powered product recommendations',
    tech: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js'],
    impact: 'Boosted conversion rates by 25%',
    demoLink: '#',
    githubLink: '#',
    aiFeature: 'Machine learning recommendation engine',
  },
  {
    title: 'Healthcare AI Assistant',
    description: 'Telemedicine platform with AI symptom checker and appointment scheduling',
    tech: ['React Native', 'Laravel', 'MySQL', 'OpenAI'],
    impact: 'Reduced patient wait times by 60%',
    demoLink: '#',
    githubLink: '#',
    aiFeature: 'AI-powered symptom analysis',
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Featured Projects
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real-world applications showcasing AI integration and technical excellence
          </p>
        </motion.div>

        <div className="space