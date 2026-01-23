// app/sections/SkillsSection.tsx - Minimalist Version
import { Code2, Server, Database, Smartphone, Zap } from 'lucide-react';

const skills = [
  {
    category: 'Frontend',
    icon: Code2,
    color: 'blue',
    items: ['React.js', 'Next.js', 'TypeScript', 'Tailwind CSS', 'HTML5/CSS3', 'JavaScript'],
  },
  {
    category: 'Backend',
    icon: Server,
    color: 'green',
    items: ['Node.js', 'Express.js', 'Laravel', 'REST APIs', 'Authentication', 'Server Setup'],
  },
  {
    category: 'Database',
    icon: Database,
    color: 'purple',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Database Design', 'Data Modeling'],
  },
  {
    category: 'Mobile',
    icon: Smartphone,
    color: 'orange',
    items: ['React Native', 'iOS & Android', 'Mobile UI/UX', 'App Deployment'],
  },
];

export default function SkillsSection() {
  const colorClasses = {
    blue: 'bg-blue-100 text-blue-600 border-blue-200',
    green: 'bg-green-100 text-green-600 border-green-200',
    purple: 'bg-purple-100 text-purple-600 border-purple-200',
    orange: 'bg-orange-100 text-orange-600 border-orange-200',
  };

  return (
    <section id="skills" className="py-20 px-4 bg-white">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <Zap className="w-12 h-12 text-blue-600 mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Development Skills
          </h2>
          <p className="text-gray-600 text-lg">
            Full-stack capabilities for building complete applications
          </p>
        </div>

        {/* Simple Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skill) => {
            const Icon = skill.icon;
            
            return (
              <div key={skill.category} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 rounded-2xl ${colorClasses[skill.color as keyof typeof colorClasses]} mb-6`}>
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {skill.category}
                </h3>
                <div className="space-y-3">
                  {skill.items.map((item) => (
                    <div key={item} className="p-3 bg-gray-50 rounded-lg border border-gray-200">
                      <span className="text-gray-700">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl font-bold text-gray-900 mb-8">Additional Skills</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {[
              'Git & GitHub',
              'VS Code',
              'Docker',
              'Vercel',
              'Postman',
              'Figma',
              'Linux',
              'Agile',
              'REST APIs',
              'Testing',
              'Deployment',
              'Security',
            ].map((skill) => (
              <span
                key={skill}
                className="px-5 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:border-blue-300 hover:text-blue-600 transition-colors"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}