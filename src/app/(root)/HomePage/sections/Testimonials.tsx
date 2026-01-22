// app/components/Testimonials.tsx
'use client';

import { motion } from 'framer-motion';
import { Star, Quote, Globe, Briefcase, Rocket, Zap, Award, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      name: 'Alex Johnson',
      role: 'CEO, TechStart Inc.',
      company: 'USA',
      image: 'AJ',
      rating: 5,
      content: 'Joynal transformed our entire platform with AI integration. Our user engagement increased by 45% and customer support queries reduced by 70%. His expertise in both development and AI is exceptional.',
      project: 'AI-Powered SaaS Platform',
      icon: Rocket,
      color: 'from-blue-500 to-purple-500',
    },
    {
      name: 'Sarah Chen',
      role: 'Product Manager',
      company: 'HealthTech Solutions',
      image: 'SC',
      rating: 5,
      content: 'Working with Joynal was a game-changer for our healthcare app. The AI symptom checker he implemented is 95% accurate and reduced wait times significantly. Highly recommended!',
      project: 'Healthcare AI Assistant',
      icon: Briefcase,
      color: 'from-green-500 to-emerald-500',
    },
    {
      name: 'Michael Rodriguez',
      role: 'CTO, E-Commerce Global',
      image: 'MR',
      company: 'Spain',
      rating: 5,
      content: 'The AI recommendation engine Joynal built increased our conversion rates by 28%. His understanding of both business needs and technical implementation is outstanding.',
      project: 'E-commerce Intelligence Suite',
      icon: TrendingUp,
      color: 'from-orange-500 to-red-500',
    },
    {
      name: 'Emma Wilson',
      role: 'Founder, ContentAI',
      image: 'EW',
      company: 'UK',
      rating: 5,
      content: 'Best investment we made! Joynal\'s AI content platform saves us 40 hours of manual work per week. His attention to detail and problem-solving skills are top-notch.',
      project: 'Content Generation Platform',
      icon: Zap,
      color: 'from-purple-500 to-pink-500',
    },
    {
      name: 'David Kim',
      role: 'Director of Engineering',
      company: 'FinTech Pro',
      image: 'DK',
      rating: 5,
      content: 'Joynal delivered a complex fintech solution ahead of schedule. His code quality, documentation, and AI integration exceeded all our expectations.',
      project: 'Financial Analytics Dashboard',
      icon: Award,
      color: 'from-cyan-500 to-blue-500',
    },
  ];

  const stats = [
    { value: '100%', label: 'Client Satisfaction' },
    { value: '50+', label: 'Happy Clients' },
    { value: '4.9/5', label: 'Average Rating' },
    { value: '40+', label: '5-Star Reviews' },
  ];

  return (
    <section id="testimonials" className="py-20 px-4 bg-gradient-to-br from-white to-gray-50">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-100 mb-6">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-medium text-blue-600">
              Fiverr Top Rated • 5-Star Reviews
            </span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Clients Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take my word for it. Here&apos;s what clients say about working with me.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Testimonial Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-xl relative overflow-hidden">
              {/* Quote Icon */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full opacity-50" />
              <Quote className="absolute -top-2 -right-2 w-24 h-24 text-blue-100" />
              
              {/* Client Info */}
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${testimonials[activeTestimonial].color} flex items-center justify-center shadow-lg`}>
                  <span className="text-2xl font-bold text-white">
                    {testimonials[activeTestimonial].image}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {testimonials[activeTestimonial].name}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Briefcase className="w-4 h-4" />
                    <span>{testimonials[activeTestimonial].role}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                    <Globe className="w-4 h-4" />
                    <span>{testimonials[activeTestimonial].company}</span>
                  </div>
                </div>
              </div>
              
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeTestimonial].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              
              {/* Testimonial Content */}
              <blockquote className="text-xl text-gray-700 italic mb-8 leading-relaxed">
                &ldquo;{testimonials[activeTestimonial].content}&rdquo;
              </blockquote>
              
              {/* Project Info */}
              <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${testimonials[activeTestimonial].color} flex items-center justify-center`}>
                  <testimonials[activeTestimonial].icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-500">Project</div>
                  <div className="font-bold text-gray-900">
                    {testimonials[activeTestimonial].project}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Testimonial List & Stats */}
          <div className="space-y-8">
            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="grid grid-cols-2 gap-4"
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="text-3xl font-bold text-gray-900 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Testimonial Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <h3 className="text-lg font-bold text-gray-900 mb-4">
                More Client Stories
              </h3>
              
              {testimonials.map((testimonial, index) => (
                <motion.button
                  key={testimonial.name}
                  onClick={() => setActiveTestimonial(index)}
                  whileHover={{ x: 5 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    activeTestimonial === index
                      ? 'border-blue-500 bg-blue-50 shadow-sm'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${testimonial.color} flex items-center justify-center`}>
                      <span className="text-white font-bold">
                        {testimonial.image}
                      </span>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <h4 className="font-bold text-gray-900">
                          {testimonial.name}
                        </h4>
                        <div className="flex gap-0.5">
                          {[...Array(testimonial.rating)].map((_, i) => (
                            <Star key={i} className="w-3 h-3 text-yellow-500 fill-yellow-500" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-600 truncate">
                        {testimonial.project}
                      </p>
                    </div>
                  </div>
                </motion.button>
              ))}
            </motion.div>

            {/* Platforms */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl border border-blue-100 p-6"
            >
              <h3 className="font-bold text-gray-900 mb-4">Platforms</h3>
              <div className="space-y-3">
                {[
                  { platform: 'Fiverr', status: 'Top Rated', color: 'text-green-600' },
                  { platform: 'Upwork', status: 'Rising Talent', color: 'text-blue-600' },
                  { platform: 'LinkedIn', status: 'Recommendations', color: 'text-blue-500' },
                ].map((item) => (
                  <div key={item.platform} className="flex items-center justify-between">
                    <span className="font-medium text-gray-700">{item.platform}</span>
                    <span className={`text-sm font-medium ${item.color}`}>{item.status}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Additional Mini Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-16 grid md:grid-cols-3 gap-6"
        >
          {[
            {
              content: 'Exceptionally fast delivery without compromising quality.',
              name: 'Lisa Wang',
              company: 'Startup Founder',
            },
            {
              content: 'His AI solutions saved us $50k in operational costs annually.',
              name: 'Robert Smith',
              company: 'Enterprise Client',
            },
            {
              content: 'Best developer I\'ve worked with on any platform.',
              name: 'Ahmed Hassan',
              company: 'Middle East Client',
            },
          ].map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              <p className="text-gray-600 mb-4 italic">&ldquo;{testimonial.content}&rdquo;</p>
              <div>
                <div className="font-medium text-gray-900">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.company}</div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white shadow-xl">
            <div className="text-center sm:text-left">
              <h3 className="text-2xl font-bold mb-2">Ready to join happy clients?</h3>
              <p className="text-blue-100">Let&apos;s build something amazing together</p>
            </div>
            <a
              href="#contact"
              className="px-8 py-3 bg-white text-blue-600 font-semibold rounded-xl hover:bg-gray-100 transition-colors whitespace-nowrap"
            >
              Start Your Project
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;