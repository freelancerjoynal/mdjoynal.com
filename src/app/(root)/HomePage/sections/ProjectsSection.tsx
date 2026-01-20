// app/components/SkillsSection.tsx
import { motion } from 'framer-motion';
import { Code2, Cpu, Database, Smartphone, Server, Palette } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend Mastery',
    icon: Code2,
    skills: ['React.js', 'Next.js', 'React Native', 'TypeScript', 'Tailwind CSS'],
    color: 'from-blue-500 to-cyan-500',
  },
  {
    title: 'Backend Systems',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'Laravel', 'Python', 'REST APIs'],
    color: 'from-green-500 to-emerald-500',
  },
  {
    title: 'Databases',
    icon: Database,
    skills: ['PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'Prisma'],
    color: 'from-purple-500 to-pink-500',
  },
  {
    title: 'AI & Machine Learning',
    icon: Cpu,
    skills: ['OpenAI API', 'LangChain', 'Vector Stores', 'GPT-4', 'AI Agents'],
    color: 'from-orange-500 to-red-500',
  },
  {
    title: 'Mobile Development',
    icon: Smartphone,
    skills: ['React Native', 'iOS', 'Android', 'Expo', 'Mobile UI/UX'],
    color: 'from-indigo-500 to-purple-500',
  },
  {
    title: 'DevOps & Tools',
    icon: Palette,
    skills: ['Docker', 'AWS', 'Git', 'CI/CD', 'Vercel'],
    color: 'from-yellow-500 to-orange-500',
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Technical Expertise
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications with AI integration
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-r ${category.color} mb-4`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              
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
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}