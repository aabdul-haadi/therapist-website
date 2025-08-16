import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, RotateCcw, CheckCircle } from 'lucide-react';
import { QuizQuestion, QuizResult } from '../types';

const quizQuestions: QuizQuestion[] = [
  {
    id: 1,
    question: "What's your primary area of concern right now?",
    options: [
      { text: "Anxiety and worry", value: "anxiety", weight: { anxiety: 3, trauma: 1 } },
      { text: "Feeling depressed or sad", value: "depression", weight: { depression: 3, anxiety: 1 } },
      { text: "Relationship difficulties", value: "relationships", weight: { relationships: 3, family: 2 } },
      { text: "Past traumatic experiences", value: "trauma", weight: { trauma: 3, anxiety: 2 } },
      { text: "Family conflicts", value: "family", weight: { family: 3, relationships: 2 } },
      { text: "Teen/adolescent struggles", value: "teen", weight: { teen: 3, anxiety: 1 } }
    ]
  },
  {
    id: 2,
    question: "How important is integrating faith into your healing journey?",
    options: [
      { text: "Very important - it's central to who I am", value: "very", weight: { christian: 3 } },
      { text: "Somewhat important - I'm open to it", value: "somewhat", weight: { christian: 2 } },
      { text: "Not sure - I'm exploring", value: "exploring", weight: { christian: 1 } }
    ]
  },
  {
    id: 3,
    question: "Who are you seeking help for?",
    options: [
      { text: "Myself (adult woman)", value: "adult", weight: { anxiety: 1, depression: 1, relationships: 1, trauma: 1 } },
      { text: "My teenage daughter", value: "teen", weight: { teen: 3 } },
      { text: "Both of us", value: "both", weight: { teen: 2, family: 2 } }
    ]
  }
];

const quizResults: Record<string, QuizResult> = {
  anxiety: {
    type: "anxiety",
    title: "Anxiety & Depression Counseling",
    description: "You may benefit from specialized support for managing anxiety and depressive symptoms through evidence-based techniques combined with faith-based healing.",
    services: ["Individual therapy sessions", "CBT and mindfulness techniques", "Faith-integrated coping strategies", "Stress management tools"]
  },
  depression: {
    type: "depression",
    title: "Depression & Mental Health Support",
    description: "Professional counseling can help you navigate depression with compassionate, faith-centered approaches that honor your healing journey.",
    services: ["Depression counseling", "Cognitive behavioral therapy", "Spiritual integration", "Hope restoration techniques"]
  },
  relationships: {
    type: "relationships",
    title: "Relationship & Family Counseling",
    description: "Strengthen your relationships and heal family dynamics through Christian counseling that focuses on love, forgiveness, and healthy communication.",
    services: ["Relationship therapy", "Communication skills", "Conflict resolution", "Faith-based relationship building"]
  },
  trauma: {
    type: "trauma",
    title: "Trauma Recovery Counseling",
    description: "Find healing from past traumas in a safe, supportive environment that honors your faith and celebrates your resilience.",
    services: ["Trauma-informed therapy", "EMDR therapy", "Faith-based healing", "Safety and coping strategies"]
  },
  teen: {
    type: "teen",
    title: "Adolescent Counseling",
    description: "Specialized support for teen girls navigating life challenges, identity development, and emotional well-being through faith-centered counseling.",
    services: ["Teen individual therapy", "Identity and self-esteem building", "Coping skills development", "Christian guidance for adolescents"]
  },
  family: {
    type: "family",
    title: "Family Counseling",
    description: "Restore harmony in your family relationships through counseling that emphasizes love, understanding, and Christian values.",
    services: ["Family therapy sessions", "Parent-teen communication", "Conflict resolution", "Faith-based family healing"]
  }
};

const Quiz: React.FC = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isComplete, setIsComplete] = useState(false);
  const [result, setResult] = useState<QuizResult | null>(null);

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [currentQuestion]: value };
    setAnswers(newAnswers);

    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      calculateResult(newAnswers);
    }
  };

  const calculateResult = (allAnswers: Record<number, string>) => {
    const scores: Record<string, number> = {};

    Object.entries(allAnswers).forEach(([questionIndex, answer]) => {
      const question = quizQuestions[parseInt(questionIndex)];
      const option = question.options.find(opt => opt.value === answer);
      
      if (option?.weight) {
        Object.entries(option.weight).forEach(([category, weight]) => {
          scores[category] = (scores[category] || 0) + weight;
        });
      }
    });

    const topCategory = Object.entries(scores).reduce((a, b) => 
      scores[a[0]] > scores[b[0]] ? a : b
    )[0];

    setResult(quizResults[topCategory] || quizResults.anxiety);
    setIsComplete(true);
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers({});
    setIsComplete(false);
    setResult(null);
  };

  if (isComplete && result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto"
      >
        <div className="text-center mb-6">
          <CheckCircle className="h-16 w-16 text-green-500 mx-auto mb-4" />
          <h3 className="text-2xl font-bold text-slate-800 mb-2">Your Personalized Recommendation</h3>
        </div>

        <div className="bg-gradient-to-br from-rose-50 to-blue-50 rounded-xl p-6 mb-6">
          <h4 className="text-xl font-semibold text-slate-800 mb-3">{result.title}</h4>
          <p className="text-slate-600 mb-4">{result.description}</p>
          
          <div className="space-y-2">
            <h5 className="font-medium text-slate-700 mb-2">Recommended services include:</h5>
            {result.services.map((service, index) => (
              <div key={index} className="flex items-center text-slate-600">
                <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                <span>{service}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => window.location.href = '/getting-started'}
            className="flex-1 bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white px-6 py-3 rounded-full font-semibold transition-all duration-300 transform hover:scale-105"
          >
            Schedule Free Consultation
          </button>
          <button
            onClick={resetQuiz}
            className="flex items-center justify-center px-6 py-3 border-2 border-slate-300 hover:border-rose-400 text-slate-700 hover:text-rose-600 rounded-full font-semibold transition-colors duration-300"
          >
            <RotateCcw className="h-4 w-4 mr-2" />
            Retake Quiz
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-2xl mx-auto">
      <div className="mb-6">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-slate-800">What Counseling Is Right for You?</h3>
          <span className="text-sm text-slate-500">
            {currentQuestion + 1} of {quizQuestions.length}
          </span>
        </div>
        
        {/* Progress Bar */}
        <div className="w-full bg-slate-200 rounded-full h-2 mb-6">
          <motion.div
            className="bg-gradient-to-r from-rose-500 to-pink-500 h-2 rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
        >
          <h4 className="text-xl font-semibold text-slate-800 mb-6">
            {quizQuestions[currentQuestion].question}
          </h4>

          <div className="space-y-3">
            {quizQuestions[currentQuestion].options.map((option, index) => (
              <motion.button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className="w-full text-left p-4 border-2 border-slate-200 hover:border-rose-300 hover:bg-rose-50 rounded-xl transition-all duration-200 group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center justify-between">
                  <span className="text-slate-700 group-hover:text-rose-600">
                    {option.text}
                  </span>
                  <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-rose-500 group-hover:translate-x-1 transition-all duration-200" />
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default Quiz;