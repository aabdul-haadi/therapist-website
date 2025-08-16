import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import Quiz from '../components/Quiz';
import { Heart, Shield, Users, Brain, Sparkles, Home, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Services: React.FC = () => {
  const services = [
    {
      id: 'anxiety-depression',
      icon: <Brain className="h-8 w-8" />,
      title: 'Anxiety & Depression Counseling',
      shortDescription: 'Find peace and hope through evidence-based techniques combined with faith-centered healing.',
      fullDescription: 'Anxiety and depression can feel overwhelming, but you don\'t have to face them alone. Using a combination of Cognitive Behavioral Therapy (CBT), Dialectical Behavior Therapy (DBT), and mindfulness techniques integrated with Christian principles, we\'ll work together to help you manage symptoms, develop healthy coping strategies, and rediscover joy and peace in your daily life.',
      techniques: ['Cognitive Behavioral Therapy (CBT)', 'Mindfulness practices', 'Faith-based coping strategies', 'Stress management tools'],
      color: 'from-blue-500 to-teal-500'
    },
    {
      id: 'relationships',
      icon: <Heart className="h-8 w-8" />,
      title: 'Relationship & Family Counseling',
      shortDescription: 'Strengthen your relationships through love, forgiveness, and healthy communication patterns.',
      fullDescription: 'Relationships are one of God\'s greatest gifts, but they can also be sources of pain and conflict. Whether you\'re struggling with marriage difficulties, family dynamics, or friendship challenges, I provide a safe space to explore patterns, improve communication, and rebuild trust. My approach emphasizes biblical principles of love, forgiveness, and grace while teaching practical skills for healthy relationships.',
      techniques: ['Communication skills training', 'Conflict resolution', 'Forgiveness work', 'Boundary setting'],
      color: 'from-rose-500 to-pink-500'
    },
    {
      id: 'trauma',
      icon: <Shield className="h-8 w-8" />,
      title: 'Trauma Recovery Counseling',
      shortDescription: 'Heal from past wounds in a safe environment that celebrates your strength and resilience.',
      fullDescription: 'Trauma can leave lasting wounds on both the heart and mind, but healing is possible. Using trauma-informed care and EMDR therapy, combined with the healing power of faith, we\'ll work together to process difficult experiences, develop safety and coping strategies, and reclaim your sense of strength and hope. You\'ll learn that you are not defined by what happened to you, but by God\'s love and your incredible resilience.',
      techniques: ['EMDR therapy', 'Trauma-informed care', 'Safety planning', 'Faith-based healing'],
      color: 'from-purple-500 to-indigo-500'
    },
    {
      id: 'teen',
      icon: <Users className="h-8 w-8" />,
      title: 'Adolescent Counseling',
      shortDescription: 'Specialized support for teen girls navigating identity, relationships, and emotional challenges.',
      fullDescription: 'The teenage years can be incredibly challenging, filled with questions about identity, purpose, and belonging. I specialize in helping teen girls navigate these complex years with confidence and grace. Through a combination of age-appropriate therapeutic techniques and Christian guidance, we\'ll address issues like anxiety, depression, peer pressure, family conflicts, and identity development in a way that honors both their growing independence and their need for support.',
      techniques: ['Teen-focused CBT', 'Identity development work', 'Coping skills training', 'Christian guidance for adolescents'],
      color: 'from-green-500 to-teal-500'
    },
    {
      id: 'christian',
      icon: <Sparkles className="h-8 w-8" />,
      title: 'Christian Counseling',
      shortDescription: 'Integrate your faith journey with professional counseling for holistic healing.',
      fullDescription: 'Faith is not separate from your mental health – it\'s an integral part of who you are. Christian counseling integrates biblical wisdom with professional therapeutic techniques to address your whole person: mind, body, and spirit. We\'ll explore how your relationship with God intersects with your current struggles, find strength in Scripture, and discover how your faith can be a source of healing and hope throughout your journey.',
      techniques: ['Scripture integration', 'Prayer in therapy', 'Spiritual assessment', 'Faith-based coping strategies'],
      color: 'from-yellow-500 to-orange-500'
    },
    {
      id: 'family',
      icon: <Home className="h-8 w-8" />,
      title: 'Family Dynamics Counseling',
      shortDescription: 'Restore harmony and understanding within your family through Christ-centered approaches.',
      fullDescription: 'Family relationships can be both our greatest source of joy and our deepest source of pain. When family dynamics become strained, it affects everyone involved. Using family systems therapy combined with Christian principles, we\'ll work to improve communication, resolve conflicts, strengthen bonds, and create a family environment rooted in love, respect, and understanding.',
      techniques: ['Family systems therapy', 'Parent-child communication', 'Conflict resolution', 'Family faith practices'],
      color: 'from-amber-500 to-red-500'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
              Counseling{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Services
              </span>
            </h1>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8 leading-relaxed">
              Compassionate, faith-based counseling services designed specifically for women and 
              teen girls. Each service integrates professional expertise with Christian principles 
              to support your whole-person healing journey.
            </p>
            <Link
              to="/getting-started"
              className="inline-flex items-center bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105"
            >
              Schedule Free Consultation
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <AnimatedSection
                key={service.id}
                delay={index * 0.1}
                className="group"
              >
                <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 h-full hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                  <div className={`text-white w-16 h-16 rounded-2xl flex items-center justify-center mb-6 bg-gradient-to-r ${service.color} group-hover:scale-110 transition-transform`}>
                    {service.icon}
                  </div>
                  
                  <h3 className="text-2xl font-bold text-slate-800 mb-4">
                    {service.title}
                  </h3>
                  
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.shortDescription}
                  </p>

                  <div className="mb-6">
                    <h4 className="font-semibold text-slate-800 mb-3">Approach includes:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {service.techniques.map((technique, i) => (
                        <div key={i} className="flex items-center text-sm text-slate-600">
                          <div className="w-2 h-2 bg-rose-400 rounded-full mr-2 flex-shrink-0"></div>
                          {technique}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-4 mb-6">
                    <p className="text-slate-600 text-sm leading-relaxed">
                      {service.fullDescription}
                    </p>
                  </div>

                  <Link
                    to="/getting-started"
                    className="inline-flex items-center text-rose-600 hover:text-rose-700 font-semibold group-hover:translate-x-1 transition-all duration-200"
                  >
                    Learn More & Book Session
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Quiz Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Which Service Is{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 font-script">
                Right
              </span>{' '}
              for You?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Not sure where to start? Take our personalized quiz to discover which counseling 
              services might be the best fit for your current needs and situation.
            </p>
          </div>

          <Quiz />
        </div>
      </AnimatedSection>

      {/* Therapy Approach */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-8">
            My{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500 font-script">
              Approach
            </span>
          </h2>
          
          <div className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-3xl p-8 mb-12">
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Every person who walks into my office (or joins a virtual session) is unique, with their 
              own story, strengths, and challenges. That's why I don't believe in a one-size-fits-all 
              approach to counseling.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed mb-6">
              Instead, I draw from various evidence-based therapeutic modalities – including CBT, DBT, 
              EMDR, and trauma-informed care – and integrate them with Christian principles to create 
              a personalized treatment plan that honors both your faith and your healing journey.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              Whether you're seeking support for anxiety, depression, trauma, relationship challenges, 
              or simply want to grow in your faith and mental wellness, I'm here to meet you where you 
              are and walk alongside you toward hope, healing, and wholeness.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Call to Action */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Take the Next Step?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Your journey toward healing and wholeness can begin today. Schedule your free consultation 
            to discuss which service might be right for you.
          </p>
          <Link
            to="/getting-started"
            className="inline-flex items-center bg-white text-rose-500 hover:text-rose-600 px-8 py-4 rounded-full text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl"
          >
            Schedule Free Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </AnimatedSection>
    </div>
  );
};

export default Services;