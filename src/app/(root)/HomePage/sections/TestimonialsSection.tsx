// app/sections/TestimonialsSection.tsx
'use client';

import { useState } from 'react';
import { Star, Quote, Globe, Briefcase } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    role: 'CEO, TechStart Inc.',
    company: 'USA',
    rating: 5,
    content: 'Joynal transformed our entire platform with AI integration. Our user engagement increased by 45% and customer support queries reduced by 70%. His expertise in both development and AI is exceptional.',
    project: 'AI-Powered SaaS Platform',
    avatar: 'AJ',
    color: 'from-blue-500 to-purple-500',
  },
  {
    id: '2',
    name: 'Sarah Chen',
    role: 'Product Manager',
    company: 'HealthTech Solutions',
    rating: 5,
    content: 'Working with Joynal was a game-changer for our healthcare app. The AI symptom checker he implemented is 95% accurate and reduced wait times significantly. Highly recommended!',
    project: 'Healthcare AI Assistant',
    avatar: 'SC',
    color: 'from-green-500 to-emerald-500',
  },
  {
    id: '3',
    name: 'Michael Rodriguez',
    role: 'CTO, E-Commerce Global',
    company: 'Spain',
    rating: 5,
    content: 'The AI recommendation engine Joynal built increased our conversion rates by 28%. His understanding of both business needs and technical implementation is outstanding.',
    project: 'E-commerce Intelligence Suite',
    avatar: 'MR',
    color: 'from-orange-500 to-red-500',
  },
];

export default function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="testimonials" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-50 to-purple-50 rounded-full border border-blue-100 mb-6">
            <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            <span className="text-sm font-medium text-blue-600">
              Client Testimonials • 5-Star Reviews
            </span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Trusted by Clients Worldwide
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Don&apos;t just take my word for it. Here&apos;s what clients say about working with me.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Testimonial */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border border-gray-200 p-8 shadow-xl relative overflow-hidden">
              <Quote className="absolute -top-2 -right-2 w-24 h-24 text-blue-100" />
              
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-20 h-20 rounded-2xl bg-gradient-to-r ${testimonials[activeIndex].color} flex items-center justify-center shadow-lg`}>
                  <span className="text-2xl font-bold text-white">
                    {testimonials[activeIndex].avatar}
                  </span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {testimonials[activeIndex].name}
                  </h3>
                  <div className="flex items-center gap-2 text-gray-600">
                    <Briefcase className="w-4 h-4" />
                    <span>{testimonials[activeIndex].role}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-500 text-sm mt-1">
                    <Globe className="w-4 h-4" />
                    <span>{testimonials[activeIndex].company}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>
              
              <blockquote className="text-xl text-gray-700 italic mb-8 leading-relaxed">
                &ldquo;{testimonials[activeIndex].content}&rdquo;
              </blockquote>
              
              <div className="p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <div className="text-sm font-medium text-gray-500">Project</div>
                <div className="font-bold text-gray-900">
                  {testimonials[activeIndex].project}
                </div>
              </div>
            </div>
          </div>

          {/* Testimonial Selector */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              More Client Stories
            </h3>
            
            {testimonials.map((testimonial, index) => (
              <button
                key={testimonial.id}
                onClick={() => setActiveIndex(index)}
                className={`w-full text-left p-4 rounded-xl border transition-all ${
                  activeIndex === index
                    ? 'border-blue-500 bg-blue-50 shadow-sm'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${testimonial.color} flex items-center justify-center`}>
                    <span className="text-white font-bold">
                      {testimonial.avatar}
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
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}