import { useState } from 'react';
import { Build } from '../data/builds';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ChevronRight, ChevronLeft, Check, Lightbulb, Package, ListChecks, Clock, Ruler } from 'lucide-react';

interface BuildDetailProps {
  build: Build;
  onBack: () => void;
}

const categoryEmojis: Record<string, string> = {
  'Houses': '🏠',
  'Castles & Forts': '🏰',
  'Farms & Animals': '🌾',
  'Redstone': '⚙️',
  'Decoration': '🎨',
  'Transportation': '🚂',
  'Monuments': '🗿',
  'Underground': '⛏️',
  'Fantasy': '✨',
};

const difficultyColors: Record<string, string> = {
  'Beginner': 'bg-green-500/20 text-green-300 border-green-500/30',
  'Intermediate': 'bg-blue-500/20 text-blue-300 border-blue-500/30',
  'Advanced': 'bg-purple-500/20 text-purple-300 border-purple-500/30',
  'Expert': 'bg-red-500/20 text-red-300 border-red-500/30',
};

const difficultyProgressColors: Record<string, string> = {
  'Beginner': 'bg-green-500',
  'Intermediate': 'bg-blue-500',
  'Advanced': 'bg-purple-500',
  'Expert': 'bg-red-500',
};

export default function BuildDetail({ build, onBack }: BuildDetailProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [showMaterials, setShowMaterials] = useState(false);

  const totalSteps = build.steps.length;
  const progress = (completedSteps.size / totalSteps) * 100;

  const toggleStepComplete = (index: number) => {
    setCompletedSteps(prev => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const goToNext = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const goToPrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-md border-b border-gray-700/50"
      >
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-300 hover:text-white transition-colors group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
            <span className="font-medium">All Builds</span>
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowMaterials(!showMaterials)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                showMaterials
                  ? 'bg-amber-600/30 text-amber-300 border border-amber-500/50'
                  : 'bg-gray-800/60 text-gray-300 border border-gray-600/50 hover:border-gray-500'
              }`}
            >
              <Package className="w-4 h-4" />
              Materials
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="max-w-4xl mx-auto px-4 pb-2">
          <div className="flex items-center gap-3">
            <div className="flex-1 h-2 bg-gray-700/50 rounded-full overflow-hidden">
              <motion.div
                className={`h-full rounded-full ${difficultyProgressColors[build.difficulty]}`}
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
              />
            </div>
            <span className="text-gray-400 text-sm font-mono min-w-[3rem] text-right">
              {completedSteps.size}/{totalSteps}
            </span>
          </div>
        </div>
      </motion.header>

      {/* Build Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="max-w-4xl mx-auto px-4 pt-8 pb-6"
      >
        <div className="flex items-start gap-4">
          <span className="text-5xl">{categoryEmojis[build.category] || '🏗️'}</span>
          <div className="flex-1">
            <h1 className="text-3xl md:text-4xl font-black text-white mb-2">
              {build.name}
            </h1>
            <div className="flex flex-wrap items-center gap-2 mb-3">
              <span className={`text-xs px-2.5 py-1 rounded-full border font-medium ${difficultyColors[build.difficulty]}`}>
                {build.difficulty}
              </span>
              <span className="text-gray-500 text-sm">•</span>
              <span className="text-gray-400 text-sm">{build.category}</span>
              <span className="text-gray-500 text-sm">•</span>
              <span className="text-gray-400 text-sm flex items-center gap-1">
                <Ruler className="w-3 h-3" />
                {build.size}
              </span>
              <span className="text-gray-500 text-sm">•</span>
              <span className="text-gray-400 text-sm flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {build.timeEstimate}
              </span>
              <span className="text-gray-500 text-sm">•</span>
              <span className="text-gray-400 text-sm">{totalSteps} steps</span>
            </div>
            <p className="text-gray-300 text-lg leading-relaxed">
              {build.description}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Materials Panel */}
      <AnimatePresence>
        {showMaterials && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="max-w-4xl mx-auto px-4 mb-6 overflow-hidden"
          >
            <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-5">
              <div className="flex items-center gap-2 mb-4">
                <Package className="w-5 h-5 text-amber-400" />
                <h3 className="text-white font-bold text-lg">Materials Needed</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {build.materials.map((material, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-center gap-2 bg-gray-900/40 rounded-lg px-3 py-2 border border-gray-700/30"
                  >
                    <span className="text-lg flex-shrink-0">{material.emoji}</span>
                    <div className="min-w-0">
                      <span className="text-gray-200 text-sm block truncate">{material.block}</span>
                      <span className="text-gray-500 text-xs">×{material.quantity}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Step Navigation (compact) */}
      <div className="max-w-4xl mx-auto px-4 mb-6">
        <div className="flex items-center gap-1 overflow-x-auto pb-2 scrollbar-hide">
          {build.steps.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentStep(index)}
              className={`flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold transition-all ${
                index === currentStep
                  ? 'bg-green-600 text-white scale-110 shadow-lg shadow-green-500/30'
                  : completedSteps.has(index)
                  ? 'bg-green-600/20 text-green-400 border border-green-500/30'
                  : 'bg-gray-800/60 text-gray-400 border border-gray-700/50 hover:border-gray-500'
              }`}
            >
              {completedSteps.has(index) ? <Check className="w-3.5 h-3.5" /> : index + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Current Step */}
      <div className="max-w-4xl mx-auto px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden shadow-xl"
          >
            {/* Step Header */}
            <div className="bg-gradient-to-r from-gray-800/80 to-gray-700/30 px-6 py-4 border-b border-gray-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-lg ${
                    completedSteps.has(currentStep)
                      ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                      : 'bg-gray-700/50 text-gray-300 border border-gray-600/50'
                  }`}>
                    {completedSteps.has(currentStep) ? <Check className="w-5 h-5" /> : currentStep + 1}
                  </div>
                  <div>
                    <p className="text-gray-400 text-xs font-medium uppercase tracking-wider">
                      Step {currentStep + 1} of {totalSteps}
                    </p>
                    <h2 className="text-white font-bold text-xl">
                      {build.steps[currentStep].title}
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            {/* Step Content */}
            <div className="px-6 py-6">
              <p className="text-gray-200 text-lg leading-relaxed mb-4">
                {build.steps[currentStep].instruction}
              </p>

              {build.steps[currentStep].tip && (
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 flex gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-amber-300 text-sm font-medium mb-1">💡 Pro Tip</p>
                    <p className="text-amber-200/80 text-sm leading-relaxed">
                      {build.steps[currentStep].tip}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Step Actions */}
            <div className="px-6 py-4 border-t border-gray-700/50 bg-gray-900/30 flex items-center justify-between">
              <button
                onClick={goToPrev}
                disabled={currentStep === 0}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:bg-gray-700/50"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              <button
                onClick={() => toggleStepComplete(currentStep)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all ${
                  completedSteps.has(currentStep)
                    ? 'bg-green-600/20 text-green-300 border border-green-500/50 hover:bg-green-600/30'
                    : 'bg-green-600 text-white hover:bg-green-500 shadow-lg shadow-green-500/20'
                }`}
              >
                <Check className="w-4 h-4" />
                {completedSteps.has(currentStep) ? 'Completed!' : 'Mark Complete'}
              </button>

              <button
                onClick={goToNext}
                disabled={currentStep === totalSteps - 1}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-300 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all hover:bg-gray-700/50"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Completion Message */}
        <AnimatePresence>
          {completedSteps.size === totalSteps && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-2xl p-6 text-center"
            >
              <p className="text-4xl mb-3">🎉</p>
              <h3 className="text-green-300 text-2xl font-bold mb-2">Build Complete!</h3>
              <p className="text-green-200/70">
                You've completed all {totalSteps} steps for the {build.name}. Amazing work!
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* All Steps Overview */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <div className="flex items-center gap-2 mb-4">
            <ListChecks className="w-5 h-5 text-gray-400" />
            <h3 className="text-white font-bold text-lg">All Steps Overview</h3>
          </div>
          <div className="space-y-2">
            {build.steps.map((step, index) => (
              <button
                key={index}
                onClick={() => setCurrentStep(index)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${
                  index === currentStep
                    ? 'bg-green-600/10 border border-green-500/30'
                    : 'bg-gray-800/30 border border-gray-700/30 hover:bg-gray-800/50 hover:border-gray-600/50'
                }`}
              >
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 ${
                  completedSteps.has(index)
                    ? 'bg-green-500/20 text-green-400'
                    : index === currentStep
                    ? 'bg-green-600 text-white'
                    : 'bg-gray-700/50 text-gray-400'
                }`}>
                  {completedSteps.has(index) ? <Check className="w-3.5 h-3.5" /> : index + 1}
                </div>
                <span className={`text-sm font-medium ${
                  index === currentStep ? 'text-green-300' : 'text-gray-300'
                }`}>
                  {step.title}
                </span>
                {step.tip && (
                  <span className="ml-auto text-xs text-amber-400/60 flex items-center gap-1">
                    <Lightbulb className="w-3 h-3" />
                    tip
                  </span>
                )}
              </button>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
