import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import ContactForm from '../components/ContactForm';
import { Phone, Calendar, Heart, CheckCircle, ArrowRight, Clock } from 'lucide-react';

const GettingStarted: React.FC = () => {
  const steps = [
    {
      number: '01',
      icon: <Phone className="h-8 w-8" />,
      title: 'Free Consultation Call',
      description: 'We\'ll have a brief 15-20 minute phone conversation to discuss your needs, answer your questions, and determine if we\'re a good fit.',
      details: [
        'No cost or obligation',
        'Completely confidential',
        'Learn about my approach',
        'Ask any questions you have'
      ]
    },
    {
      number: '02',
      icon: <Calendar className="h-8 w-8" />,
      title: 'Schedule Your First Session',
      description: 'If we decide to work together, we\'ll schedule your first appointment at a time that works for your schedule.',
      details: [
        'Flexible virtual appointments',
        'Evening and weekend options',
        'Secure, HIPAA-compliant platform',
        'Easy rescheduling if needed'
      ]
    },
    {
      number: '03',
      icon: <Heart className="h-8 w-8" />,
      title: 'Begin Your Healing Journey',
      description: 'In our first session, we\'ll work together to understand your goals and create a personalized treatment plan.',
      details: [
        'Safe, judgment-free environment',
        'Collaborative goal setting',
        'Faith-integrated approach',
        'Ongoing support and guidance'
      ]
    }
  ];

  const faqs = [
    {
      question: 'How much does counseling cost?',
      answer: 'I offer competitive rates for individual counseling sessions. During our free consultation call, we can discuss fees and insurance options. I believe everyone deserves access to quality mental health care, so please don\'t let financial concerns prevent you from reaching out.'
    },
    {
      question: 'Do you accept insurance?',
      answer: 'I work with several major insurance providers. During our consultation, I\'ll help you understand your benefits and what might be covered. I also offer self-pay options for those who prefer not to use insurance.'
    },
    {
      question: 'How long are counseling sessions?',
      answer: 'Individual therapy sessions are typically 50 minutes long. We\'ll meet weekly initially, and as you progress, we may adjust the frequency based on your needs and preferences.'
    },
    {
      question: 'Is virtual counseling as effective as in-person?',
      answer: 'Research shows that virtual counseling can be just as effective as in-person therapy for many concerns. I use a secure, HIPAA-compliant platform that allows us to connect safely from the comfort of your own home.'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Take the First{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Step
              </span>{' '}
              Toward Healing
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-3xl mx-auto">
              I know reaching out for help can feel scary or overwhelming. Please know that taking 
              this step requires incredible courage, and I'm honored that you're considering allowing 
              me to walk alongside you on your healing journey.
            </p>
            <div className="bg-white rounded-2xl shadow-lg p-6 inline-block">
              <div className="flex items-center justify-center text-rose-600 mb-2">
                <Clock className="h-6 w-6 mr-2" />
                <span className="font-semibold">Free 15-20 Minute Consultation</span>
              </div>
              <p className="text-slate-600 text-sm">
                No cost, no pressure – just a chance to see if we're a good fit
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Getting Started Steps */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              How to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 font-script">
                Get Started
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Beginning counseling should feel as comfortable and stress-free as possible. 
              Here's exactly what to expect when you reach out.
            </p>
          </AnimatedSection>

          <div className="space-y-12">
            {steps.map((step, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.2}
                className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} items-center gap-12`}
              >
                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center mb-4">
                    <span className="text-4xl font-bold text-rose-400 mr-4">
                      {step.number}
                    </span>
                    <div className="text-rose-500">
                      {step.icon}
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    {step.title}
                  </h3>
                  
                  <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                    {step.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {step.details.map((detail, i) => (
                      <div key={i} className="flex items-center text-slate-600">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                        <span className="text-sm">{detail}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Visual Element */}
                <div className="flex-1 max-w-md">
                  <div className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-3xl p-8 text-center">
                    <div className="text-rose-500 mb-4 flex justify-center transform scale-150">
                      {step.icon}
                    </div>
                    <div className="text-6xl font-bold text-slate-200 mb-2">
                      {step.number}
                    </div>
                    <h4 className="text-xl font-semibold text-slate-800">
                      {step.title}
                    </h4>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Ready to{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500 font-script">
                Begin
              </span>
              ?
            </h2>
            <p className="text-xl text-slate-600 max-w-2xl mx-auto">
              Fill out the form below, and I'll reach out within 24 hours to schedule your 
              free consultation call. This is your first step toward hope and healing.
            </p>
          </AnimatedSection>

          <ContactForm />
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Common{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Questions
              </span>
            </h2>
            <p className="text-xl text-slate-600">
              Here are answers to some questions you might have about getting started.
            </p>
          </AnimatedSection>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-2xl p-6"
              >
                <h3 className="text-lg font-semibold text-slate-800 mb-3">
                  {faq.question}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {faq.answer}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Encouragement Section */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            You Don't Have to Do This Alone
          </h2>
          <p className="text-xl mb-8 opacity-90 leading-relaxed">
            Whatever brought you here today – anxiety, depression, trauma, relationship struggles, 
            or simply a desire to grow – please know that seeking help is a sign of strength, 
            not weakness. You deserve support, healing, and hope.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-lg italic mb-4">
              "He heals the brokenhearted and binds up their wounds." - Psalm 147:3
            </p>
            <p className="text-sm opacity-80">
              I believe God can work through counseling to bring healing and restoration to your life.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default GettingStarted;