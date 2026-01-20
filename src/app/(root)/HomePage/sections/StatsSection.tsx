// app/components/StatsSection.tsx
import { motion } from 'framer-motion';
import { CheckCircle, Users, Clock, Star } from 'lucide-react';

const stats = [
  { label: 'Projects Completed', value: '200+', icon: CheckCircle },
  { label: 'Happy Clients', value: '50+', icon: Users },
  { label: 'Years Experience', value: '5', icon: Clock },
  { label: 'Fiverr Rating', value: '5.0 ★', icon: Star },
];

export default function StatsSection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
                <stat.icon className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-gray-900 mb-2">
                {stat.value}
              </div>
              <div className="text-gray-600">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}