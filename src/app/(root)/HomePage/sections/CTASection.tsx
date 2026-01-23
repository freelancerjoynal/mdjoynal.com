// app/sections/CTASection.tsx
import { ArrowRight, Mail, MessageSquare } from 'lucide-react';

export default function CTASection() {
  return (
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
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <a
              href="mailto:hello@joynal.dev"
              className="group px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-xl hover:shadow-xl transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              <span>Send Email</span>
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="https://wa.me/8801XXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:border-green-500 hover:text-green-600 hover:bg-green-50 transition-all duration-300 inline-flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-5 h-5" />
              <span>WhatsApp Chat</span>
            </a>
          </div>
          
          <div className="space-y-2 text-sm text-gray-500">
            <p>✉️ Email: hello@joynal.dev</p>
            <p>📱 WhatsApp: +880 1XXX-XXXXXX</p>
            <p>⏰ Response time: Typically within 2 hours</p>
            <p>🕐 Working hours: 9 AM - 6 PM (GMT+6)</p>
          </div>
        </div>
      </div>
    </section>
  );
}