// app/components/HeroSection.tsx
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Zap } from 'lucide-react';
import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4">
      {/* Background Elements */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gradient-to-r from-pink-500/10 to-blue-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-100 mb-6">
                <Sparkles className="w-4 h-4 text-blue-500" />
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
                <Link
                  href="#projects"
                  className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <span>View My Work</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="#contact"
                  className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 transition-all duration-300 inline-flex items-center justify-center gap-2"
                >
                  <Zap className="w-5 h-5" />
                  <span>Start a Project</span>
                </Link>
              </div>

              {/* Tech Stack Preview */}
              <div className="flex flex-wrap gap-3">
                {['React', 'Next.js', 'Node.js', 'Laravel', 'OpenAI', 'PostgreSQL'].map((tech) => (
                  <motion.div
                    key={tech}
                    whileHover={{ y: -2 }}
                    className="px-4 py-2 bg-white border border-gray-200 rounded-lg shadow-sm"
                  >
                    <span className="font-medium text-gray-700">{tech}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative bg-gradient-to-br from-white to-gray-50 rounded-2xl border border-gray-200 p-8 shadow-2xl">
              {/* Code Preview */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                  <span className="ml-4 text-sm font-medium text-gray-700">ai-integration.js</span>
                </div>
                
                <div className="font-mono text-sm space-y-2">
                  <div className="text-purple-600">
                    <span className="text-gray-400">// AI-Powered Content Generation</span>
                  </div>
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
                    <span className="text-red-600">"gpt-4"</span>,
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

              {/* Stats Overlay */}
              <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 flex gap-4">
                {[
                  { label: '40%', text: 'Faster Development' },
                  { label: '99%', text: 'Accuracy' },
                  { label: '24/7', text: 'AI Assistant' },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ y: -5 }}
                    className="bg-white px-4 py-3 rounded-xl border border-gray-200 shadow-lg"
                  >
                    <div className="font-bold text-gray-900">{stat.label}</div>
                    <div className="text-xs text-gray-500">{stat.text}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 border-2 border-gray-300 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-gray-400 rounded-full mt-2"></div>
        </div>
      </motion.div>
    </section>
  );
}