// app/sections/FiverrProfileSection.tsx
import { Star, ExternalLink, TrendingUp, Award, Users, Clock, Sparkles } from 'lucide-react';
import Image from 'next/image';

export default function FiverrProfileSection() {
  const fiverrStats = [
    { label: 'Overall Rating', value: '4.8', icon: Star, color: 'text-yellow-500' },
    { label: 'Orders Completed', value: '130+', icon: TrendingUp, color: 'text-green-500' },
    { label: 'Repeat Clients', value: '80%', icon: Users, color: 'text-blue-500' },
    { label: 'Avg. Response Time', value: '1 hours', icon: Clock, color: 'text-purple-500' },
  ];

  const badges = [
    { name: 'Top Rated Seller', icon: Award, color: 'from-yellow-500 to-orange-500' },
    { name: 'Level 2 Seller', icon: TrendingUp, color: 'from-green-500 to-emerald-500' },
    { name: 'Fast Delivery Pro', icon: Clock, color: 'from-blue-500 to-cyan-500' },
    { name: 'Preferred Seller', icon: Star, color: 'from-purple-500 to-pink-500' },
  ];

  return (
    <section className="py-20 px-4 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-100 mb-6">
            <Sparkles className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-600">
              Fiverr Top Rated • Level 2 Seller
            </span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted on <span className="text-green-600">Fiverr</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Join 150+ satisfied clients who&apos;ve chosen me for their AI and development projects
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Profile Card */}
          <div className="relative">
            <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-xl">
              {/* Profile Header */}
              <div className="flex items-center gap-6 mb-8">
                {/* Profile Picture */}
                <div className="relative">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
                    {/* Replace with your actual image */}
                    <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                      <Image src={'/images/joynalabedin.jpg'} width={100} height={100} alt='JA' />
                    </div>
                    {/* 
                    If you have actual image:
                    <Image
                      src="/your-picture.jpg"
                      alt="Md. Joynal Abedin"
                      width={96}
                      height={96}
                      className="w-full h-full object-cover"
                    />
                    */}
                  </div>
                  <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-green-500 rounded-full border-4 border-white flex items-center justify-center shadow-lg">
                    <Award className="w-5 h-5 text-white" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    Md. Joynal Abedin
                  </h3>
                  <p className="text-gray-600 mb-2">AI & Full-Stack Developer</p>
                  <div className="flex items-center gap-2">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                      ))}
                    </div>
                    <span className="text-sm font-medium text-gray-700">5.0 (120+ reviews)</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-8">
                {fiverrStats.map((stat) => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${stat.color} bg-opacity-10`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                        <div className="text-sm text-gray-600">{stat.label}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Badges */}
              <div className="mb-8">
                <h4 className="text-lg font-bold text-gray-900 mb-4">Achievements</h4>
                <div className="flex flex-wrap gap-3">
                  {badges.map((badge) => (
                    <div
                      key={badge.name}
                      className={`px-4 py-2 rounded-xl bg-gradient-to-r ${badge.color} text-white font-medium text-sm flex items-center gap-2`}
                    >
                      <badge.icon className="w-4 h-4" />
                      {badge.name}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA Button */}
              <a
                href="https://fiverr.com/yourusername"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 group"
              >
                <span>Visit My Fiverr Profile</span>
                <ExternalLink className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            {/* Floating Element */}
            <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-full blur-2xl" />
          </div>

          {/* Right Column - Highlights */}
          <div className="space-y-6">
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl border border-green-100 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-green-600" />
                Why Clients Choose Me
              </h3>
              <ul className="space-y-3">
                {[
                  '🎯 Clear communication and regular updates',
                  '⚡ Fast delivery without compromising quality',
                  '🤝 Long-term support and maintenance',
                  '💡 Innovative AI solutions for unique problems',
                  '📈 Focus on business results, not just code',
                  '🔧 Full transparency and collaboration',
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-green-500 rounded-full mt-2" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Popular Services</h3>
              <div className="space-y-4">
                {[
                  { service: 'AI Chatbot Development', price: 'From $500' },
                  { service: 'Full-Stack Web App', price: 'From $1,500' },
                  { service: 'API Integration', price: 'From $300' },
                  { service: 'Mobile App Development', price: 'From $2,000' },
                ].map((item, index) => (
                  <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-lg transition-colors">
                    <span className="font-medium text-gray-700">{item.service}</span>
                    <span className="font-bold text-green-600">{item.price}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}