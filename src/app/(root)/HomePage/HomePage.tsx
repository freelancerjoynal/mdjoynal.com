// app/page.tsx
import { Metadata } from 'next';
import HeroSection from './components/HeroSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import ServicesSection from './components/ServicesSection';
import ExperienceSection from './components/ExperienceSection';
import StatsSection from './components/StatsSection';
import CtaSection from './components/CtaSection';

export const metadata: Metadata = {
  title: 'Md. Joynal Abedin | AI-Powered Full-Stack Engineer & Developer',
  description: 'Senior Full-Stack & AI Solutions Engineer with 5+ years experience. Expert in React, Next.js, Node.js, Laravel, OpenAI API, and AI integration. Fiverr Top Rated developer serving global clients.',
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
  authors: [{ name: 'Md. Joynal Abedin' }],
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://joynal.dev',
    title: 'Md. Joynal Abedin | AI-Powered Full-Stack Engineer',
    description: 'Bridging traditional development excellence with cutting-edge AI integration. 5+ years experience, Fiverr Top Rated developer.',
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
    creator: '@joynal_dev',
  },
  alternates: {
    canonical: 'https://joynal.dev',
  },
  category: 'technology',
};

export default function HomePage() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-blue-500/10 rounded-full blur-3xl" />
        </div>

        <div className="container mx-auto max-w-6xl relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-100 mb-6">
                <span className="text-sm font-medium text-blue-600">
                  Fiverr Top Rated Developer
                </span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
                <span className="block text-gray-900">
                  AI-Powered
                </span>
                <span className="block bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                  Full-Stack Solutions
                </span>
              </h1>

              <p className="text-xl text-gray-600 mb-8 max-w-2xl">
                Bridging traditional development excellence with cutting-edge AI integration. 
                <span className="font-semibold text-gray-900"> 5+ years</span> of experience delivering 
                <span className="font-semibold text-gray-900"> 200+ projects</span> for global clients.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <a
                  href="#projects"
                  className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <span>View My Work</span>
                </a>
                <a
                  href="#contact"
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <span>Start a Project</span>
                </a>
              </div>

              <div className="flex flex-wrap gap-3">
                {['React', 'Next.js', 'Node.js', 'Laravel', 'OpenAI', 'PostgreSQL'].map((tech) => (
                  <div
                    key={tech}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm"
                  >
                    <span className="font-medium text-gray-700">{tech}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-8 shadow-2xl">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-6">
                    <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="ml-4 text-sm font-medium text-gray-700">ai-integration.js</span>
                  </div>
                  
                  <div className="font-mono text-sm space-y-2">
                    <div className="text-gray-400">// AI-Powered Content Generation</div>
                    <div>
                      <span className="text-blue-600">const</span>{' '}
                      <span className="text-green-600">generateContent</span> ={' '}
                      <span className="text-blue-600">async</span>{' '}
                      <span className="text-yellow-600">(</span>prompt<span className="text-yellow-600">)</span>{' '}
                      <span className="text-blue-600">=&gt;</span>{' '}
                      <span className="text-yellow-600">{'{'}</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-blue-600">const</span>{' '}
                      <span className="text-green-600">response</span> ={' '}
                      <span className="text-blue-600">await</span>{' '}
                      <span className="text-green-600">openai</span>.
                      <span className="text-yellow-600">createCompletion</span>{' '}
                      <span className="text-yellow-600">(</span>
                      <span className="text-yellow-600">{'{'}</span>
                    </div>
                    <div className="pl-8">
                      <span className="text-green-600">model</span>:
                      <span className="text-red-600">&quot;gpt-4&quot;</span>,
                    </div>
                    <div className="pl-8">
                      <span className="text-green-600">prompt</span>:{' '}
                      <span className="text-green-600">prompt</span>,
                    </div>
                    <div className="pl-8">
                      <span className="text-green-600">max_tokens</span>:{' '}
                      <span className="text-red-600">1000</span>
                    </div>
                    <div className="pl-4">
                      <span className="text-yellow-600">{'}'}</span>
                      <span className="text-yellow-600">)</span>;
                    </div>
                    <div className="pl-4">
                      <span className="text-blue-600">return</span>{' '}
                      <span className="text-green-600">response</span>.
                      <span className="text-green-600">data</span>.
                      <span className="text-green-600">choices</span>[<span className="text-red-600">0</span>].
                      <span className="text-green-600">text</span>;
                    </div>
                    <div>
                      <span className="text-yellow-600">{'}'}</span>;
                    </div>
                  </div>
                </div>

                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                  {[
                    { label: '40%', text: 'Faster Development' },
                    { label: '99%', text: 'Accuracy' },
                    { label: '24/7', text: 'AI Assistant' },
                  ].map((stat, index) => (
                    <div
                      key={index}
                      className="bg-white px-4 py-3 rounded-xl border border-gray-200 shadow-lg"
                    >
                      <div className="font-bold text-gray-900">{stat.label}</div>
                      <div className="text-xs text-gray-500">{stat.text}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Projects Completed', value: '200+' },
              { label: 'Happy Clients', value: '50+' },
              { label: 'Years Experience', value: '5' },
              { label: 'Fiverr Rating', value: '5.0 ★' },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl font-bold text-gray-900 mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-600">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Technical Expertise
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A comprehensive toolkit for building modern, scalable applications with AI integration
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: 'Frontend Mastery',
                skills: ['React.js', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS'],
                color: 'from-blue-500 to-cyan-500',
              },
              {
                title: 'Backend Systems',
                skills: ['Node.js', 'Express.js', 'Laravel', 'Python', 'REST APIs'],
                color: 'from-green-500 to-emerald-500',
              },
              {
                title: 'Databases',
                skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma'],
                color: 'from-purple-500 to-pink-500',
              },
              {
                title: 'AI & Machine Learning',
                skills: ['OpenAI API', 'LangChain', 'Vector Stores', 'GPT-4', 'AI Agents'],
                color: 'from-orange-500 to-red-500',
              },
              {
                title: 'Mobile Development',
                skills: ['React Native', 'iOS', 'Android', 'Expo', 'Mobile UI/UX'],
                color: 'from-indigo-500 to-purple-500',
              },
              {
                title: 'DevOps & Tools',
                skills: ['Docker', 'AWS', 'Git', 'CI/CD', 'Vercel'],
                color: 'from-yellow-500 to-orange-500',
              },
            ].map((category, index) => (
              <div
                key={category.title}
                className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} mb-4`} />
                
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {category.title}
                </h3>
                
                <div className="space-y-3">
                  {category.skills.map((skill) => (
                    <div key={skill} className="flex items-center justify-between">
                      <span className="text-gray-700">{skill}</span>
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-2 h-2 rounded-full mx-0.5 ${
                              i < 4 ? 'bg-blue-500' : 'bg-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-gray-50">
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
            {[
              {
                title: 'AI Content Platform',
                description: 'A SaaS platform that generates SEO-optimized content using GPT-4 and custom AI models',
                tech: ['Next.js', 'OpenAI API', 'PostgreSQL', 'Stripe'],
                impact: 'Increased user engagement by 40%',
                aiFeature: 'GPT-4 integration with custom fine-tuning',
              },
              {
                title: 'E-commerce Intelligence Suite',
                description: 'Real-time analytics dashboard with AI-powered product recommendations',
                tech: ['React', 'Node.js', 'MongoDB', 'TensorFlow.js'],
                impact: 'Boosted conversion rates by 25%',
                aiFeature: 'Machine learning recommendation engine',
              },
              {
                title: 'Healthcare AI Assistant',
                description: 'Telemedicine platform with AI symptom checker and appointment scheduling',
                tech: ['React Native', 'Laravel', 'MySQL', 'OpenAI'],
                impact: 'Reduced patient wait times by 60%',
                aiFeature: 'AI-powered symptom analysis',
              },
            ].map((project, index) => (
              <div
                key={project.title}
                className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className="grid lg:grid-cols-2 gap-8">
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
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full" />
                        <span className="font-medium text-gray-900">{project.impact}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="border-l border-gray-200 pl-8">
                    <h4 className="text-lg font-bold text-gray-900 mb-3">
                      AI Integration
                    </h4>
                    <p className="text-gray-600 mb-6">
                      {project.aiFeature}
                    </p>
                    
                    <div className="space-y-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                          <span className="text-white font-bold text-sm">AI</span>
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">Smart Automation</div>
                          <div className="text-sm text-gray-500">Reduces manual work by 70%</div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="mt-6 flex gap-4">
                      <a
                        href="#"
                        className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                      >
                        View Demo
                      </a>
                      <a
                        href="#"
                        className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:border-blue-500 hover:text-blue-600 transition-colors"
                      >
                        View Code
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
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
            {[
              {
                title: 'AI Integration',
                description: 'Implement intelligent automation, chatbots, and AI-powered features',
                features: ['OpenAI API', 'Custom LLMs', 'LangChain', 'Vector Databases'],
                price: 'From $1,500',
                color: 'from-purple-500 to-pink-500',
              },
              {
                title: 'Full-Stack Development',
                description: 'Complete web applications with modern frameworks and best practices',
                features: ['React/Next.js', 'Node.js/Laravel', 'REST APIs', 'Real-time Features'],
                price: 'From $2,000',
                color: 'from-blue-500 to-cyan-500',
              },
              {
                title: 'Mobile App Development',
                description: 'Cross-platform mobile applications for iOS and Android',
                features: ['React Native', 'iOS/Android', 'Expo', 'Mobile UI/UX'],
                price: 'From $2,500',
                color: 'from-green-500 to-emerald-500',
              },
            ].map((service, index) => (
              <div
                key={service.title}
                className="bg-white rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-xl transition-shadow"
              >
                <div className={`w-16 h-1 rounded-full bg-gradient-to-r ${service.color} mb-6`} />
                
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {service.title}
                </h3>
                
                <p className="text-gray-600 mb-6">
                  {service.description}
                </p>
                
                <ul className="space-y-3 mb-8">
                  {service.features.map((feature) => (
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
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">
              Ready to Transform Your Ideas?
            </h2>
            
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
              Let&apos;s discuss how AI-powered solutions can elevate your project. 
              I&apos;m currently accepting new clients for ambitious projects.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="mailto:hello@joynal.dev"
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <span>Send Email</span>
              </a>
              <a
                href="https://wa.me/8801XXXXXXXXX"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-green-500 hover:text-green-600 hover:bg-green-50 transition-all duration-300 inline-flex items-center justify-center gap-2"
              >
                <span>WhatsApp Chat</span>
              </a>
            </div>
            
            <div className="mt-8 text-sm text-gray-500">
              <p>Response time: Typically within 2 hours</p>
              <p className="mt-1">Working hours: 9 AM - 6 PM (GMT+6)</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}