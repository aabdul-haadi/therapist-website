import React from 'react';
import Hero from '../components/Hero';
import AnimatedSection from '../components/AnimatedSection';
import Quiz from '../components/Quiz';
import { Heart, Shield, Users, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const features = [
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Faith-Centered Healing",
      description: "Integrating Christian principles with evidence-based therapy for holistic healing that honors your spiritual journey."
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Safe & Confidential",
      description: "A secure, judgment-free space where you can share openly and find the support you need to heal and grow."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Women & Teen Focus",
      description: "Specialized care for women and teenage girls, understanding the unique challenges you face at every stage of life."
    },
    {
      icon: <Star className="h-8 w-8" />,
      title: "Proven Approaches",
      description: "Combining CBT, DBT, and mindfulness techniques with spiritual practices for comprehensive mental health care."
    }
  ];

  const testimonials = [
    {
      name: "Emily R.",
      text: "Sarah helped me find hope again when I thought there wasn't any. Her gentle, faith-based approach made all the difference in my healing journey.",
      rating: 5
    },
    {
      name: "Jessica M.",
      text: "My daughter has grown so much through her sessions with Sarah. She's more confident and has better coping skills for managing her anxiety.",
      rating: 5
    },
    {
      name: "Maria L.",
      text: "I never thought I could overcome my trauma, but Sarah's compassionate guidance and Christian perspective helped me find peace and healing.",
      rating: 5
    }
  ];

  return (
    <div className="pt-16">
      <Hero />
      
      {/* Why Choose Sarah Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Why Choose{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Faith-Based
              </span>{' '}
              Counseling?
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Experience healing that honors both your mind and spirit, combining professional 
              counseling expertise with the strength and comfort of your faith.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                className="text-center group"
              >
                <div className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-2xl p-6 hover:shadow-lg transition-all duration-300 transform hover:scale-105">
                  <div className="text-rose-500 mb-4 flex justify-center group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-semibold text-slate-800 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600">
                    {feature.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Interactive Quiz Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Find Your{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 font-script">
                Healing
              </span>{' '}
              Path
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto mb-8">
              Not sure which type of counseling is right for you? Take our personalized quiz 
              to discover the services that best match your needs and current situation.
            </p>
          </div>

          <Quiz />
        </div>
      </AnimatedSection>

      {/* About Sarah Preview */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                  Sarah
                </span>
              </h2>
              <p className="text-xl text-slate-600 mb-6 leading-relaxed">
                I'm so glad you're here. As a licensed clinical social worker and devoted Christian, 
                I understand that healing involves both the heart and the soul. My approach combines 
                evidence-based therapeutic techniques with the timeless wisdom and comfort found in faith.
              </p>
              <p className="text-lg text-slate-600 mb-8">
                Whether you're struggling with anxiety, depression, trauma, or relationship challenges, 
                I'm here to walk alongside you on your journey toward hope, healing, and wholeness.
              </p>
              <Link
                to="/about"
                className="inline-flex items-center bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Learn More About Sarah
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </div>
            
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://static.wixstatic.com/media/eb0d81_800284bf3f294f56ba06c403f0a52bf2~mv2.jpg/v1/crop/x_0,y_1487,w_4000,h_3067/fill/w_600,h_457,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2735_JPG.jpg"
                  alt="Sarah enjoying nature"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-400 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-rose-400 rounded-full animate-pulse delay-1000"></div>
            </div>
          </div>
        </div>
      </AnimatedSection>

      {/* Testimonials */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Stories of{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500 font-script">
                Hope
              </span>{' '}
              & Healing
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              Hear from women and families who have found healing, hope, and renewed strength 
              through faith-based counseling.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.2}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-slate-600 mb-4 italic">"{testimonial.text}"</p>
                <p className="text-slate-800 font-semibold">- {testimonial.name}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Call to Action */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Begin Your Healing Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Take the first step toward hope, healing, and wholeness. Schedule your free consultation today.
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

export default Home;