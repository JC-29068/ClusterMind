import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Activity, Lock } from 'lucide-react';
import { useStore } from '../store/useStore';

const slides = [
  {
    title: 'Welcome to ClusterMind',
    description: 'Discover the hidden patterns in your daily life through intelligent behavioral clustering.',
    icon: Brain,
    color: 'text-blue-500',
    bg: 'bg-blue-50',
  },
  {
    title: 'Identify Your Modes',
    description: 'We analyze your activity, location, and app usage to detect recurring states like "Deep Focus" or "Socializing".',
    icon: Activity,
    color: 'text-indigo-500',
    bg: 'bg-indigo-50',
  },
  {
    title: 'Private & Secure',
    description: 'Your data stays yours. We process your behavioral patterns securely to provide personalized insights.',
    icon: Lock,
    color: 'text-emerald-500',
    bg: 'bg-emerald-50',
  },
];

export function OnboardingScreen() {
  const [step, setStep] = useState(0);
  const completeOnboarding = useStore((state) => state.completeOnboarding);

  const nextStep = () => {
    if (step < slides.length - 1) {
      setStep(step + 1);
    } else {
      completeOnboarding();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white h-full relative">
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col items-center"
          >
            <div className={`w-32 h-32 rounded-full ${slides[step].bg} flex items-center justify-center mb-8`}>
              {React.createElement(slides[step].icon, { size: 64, className: slides[step].color })}
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-4">{slides[step].title}</h1>
            <p className="text-lg text-gray-500 leading-relaxed">{slides[step].description}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="p-8 pb-12">
        <div className="flex justify-center gap-2 mb-8">
          {slides.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === step ? 'w-8 bg-blue-600' : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>
        <button
          onClick={nextStep}
          className="w-full bg-blue-600 text-white rounded-xl py-4 font-semibold text-lg shadow-lg shadow-blue-200 active:scale-95 transition-transform"
        >
          {step === slides.length - 1 ? 'Get Started' : 'Continue'}
        </button>
      </div>
    </div>
  );
}
