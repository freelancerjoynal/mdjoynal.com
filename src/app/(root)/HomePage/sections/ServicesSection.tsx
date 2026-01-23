// app/sections/ServicesSection.tsx
import { Brain, Code2, Smartphone } from 'lucide-react';
import { Service } from '@/types';

const services: Service[] = [
  {
    id: '1',
    title: 'AI Integration',
    description: 'Implement intelligent automation, chatbots, and AI-powered features',
    features: ['OpenAI API Integration', 'Custom LLMs', 'LangChain', 'Vector Databases'],
    price: 'From $1,500',
    icon: 'Brain',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: '2',
    title: 'Full-Stack Development',
    description: 'Complete web applications with modern frameworks and best practices',
    features: ['React/Next.js', 'Node.js/Laravel', 'REST APIs', 'Real-time Features'],
    price: 'From $2,000',
    icon: 'Code2',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    id: '3',
    title: 'Mobile App Development',
    description: 'Cross-platform mobile applications for iOS and Android',
    features: ['React Native', 'iOS/Android', 'Expo', 'Mobile UI/UX'],
    price: 'From $2,500',
    icon: 'Smartphone',
    color: 'from-green-500 to-emerald-500',
  },
];

const iconMap = {
  Brain,
  Code2,
  Smartphone,
};

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 px-4 bg-gray-50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Services Offered
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            End-to-end solutions from concept to deployment
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap];
            return (
              <div
                key={service.id}
                className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-shadow duration-300"
              >
                <div className={`w-16 h-1 rounded-full bg-gradient-to-r ${service.color} mb-6`} />
                
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${service.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {service.title}
                  </h3>
                </div>
                
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature: string) => (
                    <li key={feature} className="flex items-center gap-3">
                      <div className="w-2 h-2 bg-blue-500 rounded-full" />
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
                
                <div className="flex items-center justify-between">
                  <div className="text-2xl font-bold text-gray-900">
                    {service.price}
                  </div>
                  <a
                    href="#contact"
                    className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-medium rounded-lg hover:shadow-lg transition-shadow"
                  >
                    Get Started
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}