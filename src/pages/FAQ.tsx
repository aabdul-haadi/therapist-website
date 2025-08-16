import React, { useState } from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { ChevronDown, ChevronUp, MessageCircle, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ: React.FC = () => {
  const [openItems, setOpenItems] = useState<number[]>([]);

  const toggleItem = (index: number) => {
    setOpenItems(prev =>
      prev.includes(index)
        ? prev.filter(i => i !== index)
        : [...prev, index]
    );
  };

  const faqCategories = [
    {
      title: 'Getting Started',
      questions: [
        {
          question: 'What can I expect from my first session?',
          answer: 'Your first session is all about getting to know each other and understanding what brought you here. We\'ll discuss your current concerns, your goals for therapy, and your background. I\'ll explain my approach and answer any questions you have about the counseling process. There\'s no pressure to dive deep right away – we\'ll move at a pace that feels comfortable for you.'
        },
        {
          question: 'How do I know if faith-based counseling is right for me?',
          answer: 'Faith-based counseling can be beneficial if you want to integrate your Christian beliefs into your healing journey. You don\'t need to be a "perfect" Christian or have all the answers about your faith. Whether you\'re questioning, struggling with your faith, or simply want God to be part of your healing process, we can explore how your spiritual life intersects with your mental health in a way that feels authentic to you.'
        },
        {
          question: 'Do I have to be religious to work with you?',
          answer: 'While I specialize in Christian counseling, I welcome clients who are exploring faith or who simply feel drawn to my approach. What matters most is that you feel comfortable and supported. During our consultation call, we can discuss how faith might or might not be integrated into your therapy based on your comfort level and preferences.'
        },
        {
          question: 'How long does counseling typically take?',
          answer: 'The length of counseling varies greatly depending on your individual needs, goals, and circumstances. Some people find significant relief in a few months, while others benefit from longer-term support. We\'ll regularly check in about your progress and adjust our approach as needed. Remember, healing is not linear, and there\'s no rush to "graduate" from therapy.'
        }
      ]
    },
    {
      title: 'Practical Questions',
      questions: [
        {
          question: 'What is the cost of therapy?',
          answer: 'I offer competitive rates for individual therapy sessions. The exact cost depends on the type and length of sessions. I accept several major insurance plans and also offer self-pay options. During our free consultation, I\'ll help you understand your insurance benefits and discuss payment options that work for your situation. Please don\'t let financial concerns prevent you from reaching out – we can often find a way to make counseling accessible.'
        },
        {
          question: 'Do you accept insurance?',
          answer: 'Yes, I work with several major insurance providers including [specific insurance names]. I\'ll help you verify your benefits and understand what portion of sessions might be covered. Some people choose to pay out-of-pocket to maintain complete privacy or to have more flexibility in session frequency. We can discuss what option works best for you during our consultation.'
        },
        {
          question: 'How does virtual counseling work?',
          answer: 'Virtual counseling sessions are conducted through a secure, HIPAA-compliant video platform. You\'ll receive a link before your session that you can click to join from your computer, tablet, or smartphone. All you need is a private space and a good internet connection. Many clients find virtual sessions convenient and just as effective as in-person meetings, and research supports this too.'
        },
        {
          question: 'What if I need to cancel or reschedule?',
          answer: 'Life happens, and I understand that sometimes you need to reschedule. I ask for 24-hour notice when possible, though I\'m understanding about emergencies or illness. We can easily reschedule through our secure client portal or by calling/texting. My goal is to make counseling as accessible and stress-free as possible for you.'
        }
      ]
    },
    {
      title: 'About My Approach',
      questions: [
        {
          question: 'How do you integrate faith into counseling?',
          answer: 'Faith integration happens naturally and at your comfort level. This might include discussing how your relationship with God affects your current struggles, exploring relevant Scripture that speaks to your situation, incorporating prayer if you\'d like, or examining how your faith can be a source of strength and hope. I never force faith discussions – they emerge organically as part of your healing journey.'
        },
        {
          question: 'What therapeutic approaches do you use?',
          answer: 'I draw from several evidence-based approaches including Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), EMDR for trauma, and mindfulness techniques. I also incorporate Christian principles and biblical wisdom. My approach is always personalized to your unique needs, personality, and preferences. We\'ll work together to find what resonates most with you.'
        },
        {
          question: 'Do you provide couples or family therapy?',
          answer: 'While my primary focus is individual counseling for women and teen girls, I do offer some family therapy sessions, particularly for mother-daughter relationships or family dynamics that affect my individual clients. For couples therapy, I can provide referrals to trusted colleagues who specialize in that area.'
        },
        {
          question: 'How do you handle confidentiality?',
          answer: 'Confidentiality is sacred in the therapeutic relationship. Everything you share is protected by law and professional ethics. I won\'t share information with anyone (including family members) without your written consent, except in rare situations involving imminent danger to yourself or others. We\'ll discuss confidentiality thoroughly in our first session so you understand exactly how your privacy is protected.'
        }
      ]
    },
    {
      title: 'Specific Concerns',
      questions: [
        {
          question: 'I\'m not sure if my problems are "serious enough" for counseling. How do I know?',
          answer: 'If something is bothering you enough that you\'re considering counseling, it\'s serious enough. You don\'t need to be in crisis to benefit from therapy. Whether you\'re dealing with major depression or just feeling stuck in life, counseling can help. Many people find that addressing concerns early prevents them from becoming bigger problems later.'
        },
        {
          question: 'I\'ve tried therapy before and it didn\'t help. Why would this be different?',
          answer: 'I\'m sorry your previous experience wasn\'t helpful. Sometimes it takes time to find the right therapist or approach that clicks for you. My faith-integrated approach might resonate differently, or you might be in a different place in your life now. During our consultation, we can talk about what didn\'t work before and how we might approach things differently.'
        },
        {
          question: 'What if I cry or get emotional during sessions?',
          answer: 'Crying and emotional expression are completely normal and welcome in therapy. My office (virtual or otherwise) is a safe space for all your emotions – sadness, anger, fear, joy, confusion. Emotions often carry important information about our experiences, and expressing them can be incredibly healing. I always have tissues ready and will never judge you for having feelings.'
        },
        {
          question: 'Can you prescribe medication?',
          answer: 'As a Licensed Clinical Social Worker, I cannot prescribe medication. However, I work collaboratively with psychiatrists, primary care physicians, and other healthcare providers when medication might be helpful as part of your overall treatment plan. If I believe medication could benefit you, I can help facilitate those referrals and coordinate care.'
        }
      ]
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Frequently Asked{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Questions
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed">
              I understand you might have questions about counseling, my approach, or what to expect. 
              Here are answers to the most common questions I receive. If you don't see your question here, 
              please don't hesitate to reach out.
            </p>
            <div className="bg-white rounded-2xl shadow-lg p-6 inline-block">
              <div className="flex items-center justify-center text-rose-600 mb-2">
                <MessageCircle className="h-6 w-6 mr-2" />
                <span className="font-semibold">Still have questions?</span>
              </div>
              <p className="text-slate-600 text-sm">
                Schedule a free consultation call to get personalized answers
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* FAQ Content */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {faqCategories.map((category, categoryIndex) => (
            <AnimatedSection
              key={categoryIndex}
              delay={categoryIndex * 0.1}
              className="mb-16"
            >
              <h2 className="text-3xl font-bold text-slate-800 mb-8 text-center">
                {category.title}
              </h2>
              
              <div className="space-y-4">
                {category.questions.map((faq, index) => {
                  const itemIndex = categoryIndex * 100 + index; // Unique index across categories
                  const isOpen = openItems.includes(itemIndex);
                  
                  return (
                    <div
                      key={index}
                      className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all duration-300"
                    >
                      <button
                        onClick={() => toggleItem(itemIndex)}
                        className="w-full text-left p-6 flex items-center justify-between hover:bg-white/50 transition-colors duration-200"
                      >
                        <h3 className="text-lg font-semibold text-slate-800 pr-4">
                          {faq.question}
                        </h3>
                        <div className="text-rose-500 flex-shrink-0">
                          {isOpen ? (
                            <ChevronUp className="h-6 w-6" />
                          ) : (
                            <ChevronDown className="h-6 w-6" />
                          )}
                        </div>
                      </button>
                      
                      {isOpen && (
                        <div className="px-6 pb-6">
                          <div className="border-t border-slate-200 pt-4">
                            <p className="text-slate-600 leading-relaxed">
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Still Have Questions Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-rose-50 to-blue-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
            Still Have{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 font-script">
              Questions
            </span>
            ?
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Every person's situation is unique, and you might have specific questions that weren't 
            covered here. I'd love to address your concerns personally during a free consultation call.
          </p>
          
          <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto mb-8">
            <h3 className="text-2xl font-semibold text-slate-800 mb-4">
              What You Can Expect in Our Call:
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
              {[
                'Personal answers to your questions',
                'Learn about my counseling approach',
                'Discuss your specific concerns',
                'Determine if we\'re a good fit',
                'No pressure or sales pitch',
                'Completely confidential conversation'
              ].map((item, index) => (
                <div key={index} className="flex items-center text-slate-600">
                  <div className="w-2 h-2 bg-rose-400 rounded-full mr-3 flex-shrink-0"></div>
                  <span className="text-sm">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <Link
            to="/getting-started"
            className="inline-flex items-center bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Schedule Free Consultation Call
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </AnimatedSection>

      {/* Reassurance Section */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            You're Not Alone in This Journey
          </h2>
          <p className="text-xl mb-6 opacity-90 leading-relaxed">
            It's completely normal to have questions and even feel nervous about starting counseling. 
            These feelings show that you're taking this important step seriously, and that's actually 
            a beautiful thing.
          </p>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 max-w-2xl mx-auto">
            <p className="text-lg italic mb-4">
              "Cast all your anxiety on him because he cares for you." - 1 Peter 5:7
            </p>
            <p className="text-sm opacity-80">
              God cares about every concern you have, big or small. And so do I.
            </p>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default FAQ;