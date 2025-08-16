import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import ContactForm from '../components/ContactForm';
import { Phone, Mail, MapPin, Clock, Instagram, Facebook, Heart } from 'lucide-react';

const Contact: React.FC = () => {
  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      label: 'Email',
      value: 'sarah@tikvahcounseling.com',
      href: 'mailto:sarah@tikvahcounseling.com',
      description: 'Best for non-urgent questions and scheduling'
    },
    {
      icon: <Phone className="h-6 w-6" />,
      label: 'Phone',
      value: '(123) 456-7890',
      href: 'tel:+1234567890',
      description: 'Call or text for urgent matters'
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      label: 'Location',
      value: 'Virtual Services Throughout Florida',
      href: null,
      description: 'Secure, HIPAA-compliant video sessions'
    },
    {
      icon: <Clock className="h-6 w-6" />,
      label: 'Response Time',
      value: 'Within 24 hours',
      href: null,
      description: 'I typically respond same-day on weekdays'
    }
  ];

  const officeHours = [
    { day: 'Monday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Tuesday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Wednesday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Thursday', hours: '9:00 AM - 7:00 PM' },
    { day: 'Friday', hours: '9:00 AM - 5:00 PM' },
    { day: 'Saturday', hours: 'Limited Availability' },
    { day: 'Sunday', hours: 'Closed' }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Let's{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Connect
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              I'm here to answer your questions, address your concerns, and help you take the first 
              step toward healing. Whether you're ready to schedule a consultation or just want to 
              learn more, I'd love to hear from you.
            </p>
            <div className="bg-white rounded-2xl shadow-lg p-6 inline-block">
              <div className="flex items-center justify-center text-rose-600 mb-2">
                <Heart className="h-6 w-6 mr-2" />
                <span className="font-semibold">Reaching out takes courage</span>
              </div>
              <p className="text-slate-600 text-sm">
                I'm honored that you're considering taking this important step
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Contact{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 font-script">
                Information
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Choose the contact method that feels most comfortable for you. I'm committed to 
              responding promptly and compassionately to every message.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                className="text-center group"
              >
                <div className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105 h-full">
                  <div className="text-rose-500 mb-4 flex justify-center group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-2">
                    {info.label}
                  </h3>
                  {info.href ? (
                    <a
                      href={info.href}
                      className="text-lg font-medium text-rose-600 hover:text-rose-700 transition-colors block mb-2"
                    >
                      {info.value}
                    </a>
                  ) : (
                    <p className="text-lg font-medium text-slate-800 mb-2">
                      {info.value}
                    </p>
                  )}
                  <p className="text-sm text-slate-600">
                    {info.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Office Hours */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Office{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500 font-script">
                Hours
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
              I offer flexible scheduling to accommodate your busy life, including some evening 
              and weekend appointments when needed.
            </p>
          </AnimatedSection>

          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {officeHours.map((schedule, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center py-3 border-b border-slate-100 last:border-b-0"
                >
                  <span className="font-medium text-slate-800">
                    {schedule.day}
                  </span>
                  <span className="text-slate-600">
                    {schedule.hours}
                  </span>
                </div>
              ))}
            </div>
            
            <div className="mt-8 bg-rose-50 border border-rose-200 rounded-xl p-4">
              <p className="text-rose-800 text-sm text-center">
                <strong>Emergency Note:</strong> If you're experiencing a mental health emergency, 
                please call 911 or go to your nearest emergency room. For crisis support, 
                contact the National Suicide Prevention Lifeline at 988.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Send Me a{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Message
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Ready to get started? Fill out the form below and I'll reach out within 24 hours 
              to schedule your free consultation call.
            </p>
          </AnimatedSection>

          <ContactForm />
        </div>
      </section>

      {/* Social Media & Additional Info */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Stay{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 font-script">
                Connected
              </span>
            </h2>
            <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
              Follow me on social media for encouragement, mental health tips, and insights 
              about faith-based healing.
            </p>

            <div className="flex justify-center space-x-6 mb-12">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
              >
                <Instagram className="h-8 w-8 text-rose-500" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-110"
              >
                <Facebook className="h-8 w-8 text-blue-600" />
              </a>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
              <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                Professional Information
              </h3>
              <div className="text-left space-y-2 text-slate-600">
                <p><strong>License:</strong> Licensed Clinical Social Worker (LCSW)</p>
                <p><strong>State:</strong> Licensed to practice in Florida</p>
                <p><strong>Specialization:</strong> Women and Adolescent Mental Health</p>
                <p><strong>Approach:</strong> Faith-Integrated Counseling</p>
                <p><strong>Services:</strong> Individual Therapy (Virtual)</p>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Final Encouragement */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            I'm Here When You're Ready
          </h2>
          <p className="text-xl mb-6 opacity-90 leading-relaxed">
            There's no timeline for healing, and there's no "perfect" time to reach out for help. 
            Whenever you're ready to take that step – whether it's today, tomorrow, or months 
            from now – I'll be here to support you.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-lg italic mb-4">
              "For I know the plans I have for you," declares the Lord, "plans to prosper you 
              and not to harm you, to give you hope and a future." - Jeremiah 29:11
            </p>
            <p className="text-sm opacity-80">
              Your story isn't over. There is hope, and there is healing ahead.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Contact;