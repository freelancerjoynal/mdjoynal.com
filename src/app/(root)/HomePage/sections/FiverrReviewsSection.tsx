// app/sections/FiverrReviewsSection.tsx
'use client';

import { useState } from 'react';
import { Star, Quote, Calendar, CheckCircle, Globe, ThumbsUp, ExternalLink } from 'lucide-react';

interface Review {
  id: string;
  client: string;
  country: string;
  countryFlag: string;
  rating: number;
  date: string;
  comment: string;
  project: string;
  verified: boolean;
  projectType: string;
}

export default function FiverrReviewsSection() {
  const [activeReview, setActiveReview] = useState(0);
  const [secondaryReview, setSecondaryReview] = useState(1);

  const reviews: Review[] = [
    {
      id: '1',
      client: 'Michael Thompson',
      country: 'United States',
      countryFlag: '🇺🇸',
      rating: 5,
      date: '2 weeks ago',
      comment: 'Exceptional work! Joynal built an AI chatbot that exceeded our expectations. The integration was seamless and the results are fantastic. Will definitely work with him again.',
      project: 'AI Customer Support Chatbot',
      projectType: 'AI Integration',
      verified: true,
    },
    {
      id: '2',
      client: 'Sarah Williams',
      country: 'United Kingdom',
      countryFlag: '🇬🇧',
      rating: 5,
      date: '1 month ago',
      comment: 'Joynal transformed our e-commerce platform with AI recommendations. Sales increased by 35% within the first month. His attention to detail and communication were outstanding.',
      project: 'E-commerce AI Integration',
      projectType: 'Full-Stack Development',
      verified: true,
    },
    {
      id: '3',
      client: 'Ahmed Hassan',
      country: 'Saudi Arabia',
      countryFlag: '🇸🇦',
      rating: 5,
      date: '3 weeks ago',
      comment: 'Best developer I\'ve worked with on Fiverr. Delivered a complete mobile app with AI features ahead of schedule. Highly recommended for AI projects.',
      project: 'Healthcare Mobile App with AI',
      projectType: 'Mobile Development',
      verified: true,
    },
    {
      id: '4',
      client: 'Emma Chen',
      country: 'Australia',
      countryFlag: '🇦🇺',
      rating: 5,
      date: '2 months ago',
      comment: 'Joynal\'s expertise in Laravel and AI integration saved us months of development time. The solution was scalable and well-documented.',
      project: 'Laravel SaaS Platform',
      projectType: 'Backend Development',
      verified: true,
    },
    {
      id: '5',
      client: 'Robert Johnson',
      country: 'Canada',
      countryFlag: '🇨🇦',
      rating: 5,
      date: '3 months ago',
      comment: 'Professional, skilled, and delivered exactly what we needed. The AI content generator he built saves us 20+ hours per week.',
      project: 'AI Content Generation System',
      projectType: 'AI Automation',
      verified: true,
    },
  ];

  const reviewStats = [
    { label: '5-Star Reviews', value: '120+', icon: Star },
    { label: 'Response Rate', value: '100%', icon: CheckCircle },
    { label: 'On-time Delivery', value: '98%', icon: Calendar },
    { label: 'Order Completion', value: '100%', icon: ThumbsUp },
  ];

  const handleReviewSelect = (index: number) => {
    if (activeReview === index) return;
    
    if (secondaryReview === index) {
      // Swap the two main reviews
      setSecondaryReview(activeReview);
      setActiveReview(index);
    } else {
      // Move current active to secondary, new one becomes active
      setSecondaryReview(activeReview);
      setActiveReview(index);
    }
  };

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-green-50 to-emerald-50 rounded-full border border-green-100 mb-6">
            <CheckCircle className="w-4 h-4 text-green-600" />
            <span className="text-sm font-medium text-green-600">
              Verified Reviews • Fiverr Top Rated
            </span>
          </div>
          
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            What Clients Say on <span className="text-green-600">Fiverr</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            120+ verified 5-star reviews from clients worldwide
          </p>
        </div>

        {/* Two Main Reviews Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Primary Review */}
          <div className="group">
            <div className="bg-white rounded-3xl border-2 border-blue-500 p-8 shadow-2xl relative overflow-hidden">
              {/* Verified Badge */}
              <div className="absolute top-6 right-6 px-4 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold rounded-full flex items-center gap-2 shadow-lg">
                <CheckCircle className="w-4 h-4" />
                VERIFIED REVIEW
              </div>

              {/* Flag & Info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl">{reviews[activeReview].countryFlag}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {reviews[activeReview].client}
                  </h3>
                  <div className="flex items-center gap-3 text-gray-600 mt-1">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      <span>{reviews[activeReview].country}</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{reviews[activeReview].date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(reviews[activeReview].rating)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative mb-8">
                <Quote className="absolute -top-2 -left-2 w-16 h-16 text-blue-100 group-hover:text-blue-200 transition-colors" />
                <blockquote className="text-xl text-gray-700 italic pl-10 leading-relaxed">
                  &ldquo;{reviews[activeReview].comment}&rdquo;
                </blockquote>
              </div>

              {/* Project Info */}
              <div className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                <div className="text-sm font-medium text-gray-500 mb-2">PROJECT</div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-gray-900 text-lg">
                      {reviews[activeReview].project}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {reviews[activeReview].projectType}
                    </div>
                  </div>
                  <ThumbsUp className="w-10 h-10 text-blue-500" />
                </div>
              </div>
            </div>
          </div>

          {/* Secondary Review */}
          <div className="group">
            <div className="bg-white rounded-3xl border-2 border-green-500 p-8 shadow-2xl relative overflow-hidden">
              {/* Verified Badge */}
              <div className="absolute top-6 right-6 px-4 py-1.5 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm font-bold rounded-full flex items-center gap-2 shadow-lg">
                <CheckCircle className="w-4 h-4" />
                VERIFIED REVIEW
              </div>

              {/* Flag & Info */}
              <div className="flex items-center gap-4 mb-6">
                <div className="text-3xl">{reviews[secondaryReview].countryFlag}</div>
                <div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {reviews[secondaryReview].client}
                  </h3>
                  <div className="flex items-center gap-3 text-gray-600 mt-1">
                    <div className="flex items-center gap-2">
                      <Globe className="w-4 h-4" />
                      <span>{reviews[secondaryReview].country}</span>
                    </div>
                    <span className="text-gray-300">•</span>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4" />
                      <span>{reviews[secondaryReview].date}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(reviews[secondaryReview].rating)].map((_, i) => (
                  <Star key={i} className="w-7 h-7 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              {/* Quote */}
              <div className="relative mb-8">
                <Quote className="absolute -top-2 -left-2 w-16 h-16 text-green-100 group-hover:text-green-200 transition-colors" />
                <blockquote className="text-xl text-gray-700 italic pl-10 leading-relaxed">
                  &ldquo;{reviews[secondaryReview].comment}&rdquo;
                </blockquote>
              </div>

              {/* Project Info */}
              <div className="p-6 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <div className="text-sm font-medium text-gray-500 mb-2">PROJECT</div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-bold text-gray-900 text-lg">
                      {reviews[secondaryReview].project}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">
                      {reviews[secondaryReview].projectType}
                    </div>
                  </div>
                  <ThumbsUp className="w-10 h-10 text-green-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Review Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {reviewStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-2xl border border-gray-200 p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl">
                  <stat.icon className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* More Reviews Grid */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-6">More Verified Reviews</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map((review, index) => {
              if (index === activeReview || index === secondaryReview) return null;
              
              return (
                <button
                  key={review.id}
                  onClick={() => handleReviewSelect(index)}
                  className={`text-left p-6 rounded-2xl border transition-all duration-300 ${
                    activeReview === index || secondaryReview === index
                      ? 'border-green-500 bg-green-50 shadow-lg transform -translate-y-1'
                      : 'border-gray-200 bg-white hover:border-green-300 hover:shadow-md'
                  }`}
                >
                  {/* Verified Badge */}
                  {review.verified && (
                    <div className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 text-xs font-medium rounded-full mb-4">
                      <CheckCircle className="w-3 h-3" />
                      Verified
                    </div>
                  )}

                  <div className="flex items-center gap-3 mb-4">
                    <div className="text-2xl">{review.countryFlag}</div>
                    <div>
                      <div className="font-bold text-gray-900">{review.client}</div>
                      <div className="text-sm text-gray-500">{review.country}</div>
                    </div>
                  </div>

                  <div className="flex gap-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    ))}
                  </div>

                  <p className="text-gray-600 mb-4 line-clamp-3 text-sm">
                    &ldquo;{review.comment}&rdquo;
                  </p>

                  <div className="text-xs text-gray-500 flex items-center justify-between">
                    <span>{review.date}</span>
                    <span className="px-2 py-1 bg-gray-100 rounded">{review.projectType}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-gradient-to-r from-green-500 via-emerald-600 to-green-700 rounded-2xl p-10 text-white shadow-2xl">
            <div className="text-center sm:text-left">
              <div className="flex items-center gap-3 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-6 h-6 text-yellow-300 fill-yellow-300" />
                ))}
                <span className="text-lg font-bold">5.0 Rating</span>
              </div>
              <h3 className="text-3xl font-bold mb-2">Experience 5-Star Service</h3>
              <p className="text-green-100 text-lg">Join 150+ satisfied clients on Fiverr</p>
            </div>
            <a
              href="https://fiverr.com/joynal_dev"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-white text-green-600 font-bold rounded-xl hover:bg-gray-100 transition-all duration-300 whitespace-nowrap flex items-center gap-3 shadow-lg hover:shadow-xl"
            >
              <span>View All Reviews on Fiverr</span>
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}