// app/sections/StatsSection.tsx
import { CheckCircle, Users, Clock, Star } from 'lucide-react';

const stats = [
  { value: '200+', label: 'Projects Completed', icon: CheckCircle },
  { value: '50+', label: 'Happy Clients', icon: Users },
  { value: '5 Years', label: 'Experience', icon: Clock },
  { value: '5.0 ★', label: 'Average Rating', icon: Star },
];

export default function StatsSection() {
  return (
    <section className="py-16 px-4 bg-gradient-to-r from-blue-50 to-purple-50">
      <div className="container mx-auto max-w-6xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white rounded-2xl shadow-lg mb-4">
                <stat.icon className="w-8 h-8 text-blue-600" />
              </div>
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
  );
}