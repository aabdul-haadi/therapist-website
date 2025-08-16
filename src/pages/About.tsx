import React from 'react';
import AnimatedSection from '../components/AnimatedSection';
import { GraduationCap, Heart, Users, Award, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const About: React.FC = () => {
  const credentials = [
    {
      icon: <GraduationCap className="h-6 w-6" />,
      title: "Master of Social Work (MSW)",
      description: "Advanced clinical training in mental health counseling"
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Licensed Clinical Social Worker",
      description: "Licensed to practice in the state of Florida"
    },
    {
      icon: <Heart className="h-6 w-6" />,
      title: "Christian Counseling Certification",
      description: "Specialized training in faith-integrated therapy"
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Trauma-Informed Care",
      description: "Advanced training in trauma recovery and EMDR"
    }
  ];

  const values = [
    {
      title: "Faith & Healing",
      description: "I believe that true healing encompasses both the mind and spirit. By integrating biblical principles with evidence-based therapy, we can address the whole person."
    },
    {
      title: "Compassionate Care",
      description: "Every person deserves to be heard, understood, and treated with dignity. I strive to create a safe, non-judgmental space for healing to occur."
    },
    {
      title: "Empowerment",
      description: "My goal is to help you discover your inner strength and resilience, equipping you with tools to navigate life's challenges with confidence."
    },
    {
      title: "Hope & Restoration",
      description: "No matter how difficult your circumstances, there is always hope for healing and restoration through God's grace and professional care."
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <AnimatedSection>
              <h1 className="text-5xl md:text-6xl font-bold text-slate-800 mb-6">
                Hi, I'm{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                  Sarah
                </span>
              </h1>
              <p className="text-xl text-slate-600 mb-6 leading-relaxed">
                I'm so happy you're here. As a licensed clinical social worker and devoted follower 
                of Christ, I understand that life can sometimes feel overwhelming. Whether you're 
                dealing with anxiety, depression, trauma, or relationship challenges, you don't have 
                to face these struggles alone.
              </p>
              <p className="text-lg text-slate-600 mb-8">
                My approach to counseling is rooted in both professional expertise and deep faith. 
                I believe that God desires healing and wholeness for each of us, and I'm honored 
                to be part of your journey toward hope and restoration.
              </p>
              <Link
                to="/getting-started"
                className="inline-flex items-center bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
              >
                Schedule Your Free Consultation
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="relative">
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src="https://static.wixstatic.com/media/eb0d81_0756b64ec22f447e9f16835302e9796b~mv2.jpg/v1/crop/x_0,y_260,w_4000,h_5740/fill/w_399,h_581,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/eb0d81_0756b64ec22f447e9f16835302e9796b~mv2.jpg"
                    alt="Sarah - Licensed Clinical Social Worker"
                    className="w-full h-[600px] object-cover"
                    loading="lazy"
                  />
                </div>
                {/* Decorative elements */}
                <div className="absolute -top-4 -right-4 w-8 h-8 bg-blue-400 rounded-full animate-pulse"></div>
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-rose-400 rounded-full animate-pulse delay-1000"></div>
                <div className="absolute top-1/2 -left-8 w-6 h-6 bg-green-400 rounded-full animate-pulse delay-500"></div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* My Story Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              My{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-teal-500 font-script">
                Story
              </span>
            </h2>
          </div>

          <div className="prose prose-lg mx-auto text-slate-600">
            <p className="text-xl mb-6">
              My journey into counseling began with my own experiences of struggle and healing. 
              Like many of the women I now serve, I've faced seasons of anxiety, relationship 
              challenges, and times when hope felt distant.
            </p>
            
            <p className="mb-6">
              It was through my own healing process that I discovered the powerful combination of 
              professional therapy and faith-based support. I experienced firsthand how God can 
              work through skilled counselors to bring restoration and renewal.
            </p>

            <p className="mb-6">
              This personal journey, combined with my professional training, ignited a passion 
              for helping other women and teenage girls find their way through life's challenges. 
              I specialize in working with women and teens because I understand the unique pressures, 
              expectations, and struggles that we face.
            </p>

            <p className="mb-8">
              When I'm not in session with clients, you'll find me enjoying time with my family, 
              practicing Pilates, taking walks in nature, or diving into a good book. I believe 
              that self-care and maintaining balance are essential not just for my clients, 
              but for me as well.
            </p>
          </div>
        </div>
      </AnimatedSection>

      {/* Credentials Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              Professional{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500 font-script">
                Credentials
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              I'm committed to providing the highest quality care through ongoing education, 
              professional development, and evidence-based practices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {credentials.map((credential, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.1}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <div className="flex items-center mb-4">
                  <div className="text-rose-500 mr-4">
                    {credential.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-slate-800">
                    {credential.title}
                  </h3>
                </div>
                <p className="text-slate-600">
                  {credential.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Values Section */}
      <AnimatedSection className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
              My{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-500 font-script">
                Values
              </span>
            </h2>
            <p className="text-xl text-slate-600 max-w-3xl mx-auto">
              These core values guide every aspect of my practice and inform how I approach 
              each therapeutic relationship.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {values.map((value, index) => (
              <AnimatedSection
                key={index}
                delay={index * 0.2}
                className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-2xl font-semibold text-slate-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {value.description}
                </p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Personal Touch Section */}
      <AnimatedSection className="py-20 bg-gradient-to-br from-blue-50 via-rose-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="https://static.wixstatic.com/media/eb0d81_800284bf3f294f56ba06c403f0a52bf2~mv2.jpg/v1/crop/x_0,y_1487,w_4000,h_3067/fill/w_600,h_457,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/IMG_2735_JPG.jpg"
                  alt="Sarah enjoying life outside of work"
                  className="w-full h-[400px] object-cover"
                  loading="lazy"
                />
              </div>
            </div>

            <AnimatedSection delay={0.3}>
              <h2 className="text-4xl md:text-5xl font-bold text-slate-800 mb-6">
                Beyond the{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-teal-500 font-script">
                  Office
                </span>
              </h2>
              <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                I believe that who I am outside of work deeply influences who I am as a counselor. 
                My personal experiences with faith, family, and life's ups and downs help me connect 
                authentically with my clients.
              </p>
              <p className="text-lg text-slate-600 mb-6">
                I'm a wife, a friend, and someone who has learned that vulnerability and strength 
                often go hand in hand. I love spending time in nature, practicing yoga and Pilates, 
                and finding quiet moments for reflection and prayer.
              </p>
              <p className="text-lg text-slate-600 mb-8">
                These practices remind me daily of the importance of self-care, mindfulness, 
                and maintaining a healthy balance – lessons I'm passionate about sharing with 
                my clients.
              </p>
            </AnimatedSection>
          </div>
        </div>
      </AnimatedSection>

      {/* Call to Action */}
      <AnimatedSection className="py-20 bg-gradient-to-r from-rose-500 to-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            I'd be honored to walk alongside you on your path to healing and wholeness. 
            Let's schedule a time to talk about how I can support you.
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

export default About;