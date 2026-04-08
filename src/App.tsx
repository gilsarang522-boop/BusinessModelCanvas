import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play } from 'lucide-react';
import { bmcElements } from './data/bmcElements';
import { StepView } from './components/StepView';
import { CanvasView } from './components/CanvasView';

type AppState = 'intro' | 'steps' | 'canvas';

export default function App() {
  const [appState, setAppState] = useState<AppState>('intro');
  const [currentStep, setCurrentStep] = useState(0);
  const [canvasData, setCanvasData] = useState<Record<string, string>>({});

  const handleStart = () => {
    setAppState('steps');
    setCurrentStep(0);
  };

  const handleSaveStep = (value: string) => {
    const elementId = bmcElements[currentStep].id;
    setCanvasData(prev => ({ ...prev, [elementId]: value }));
  };

  const handleNext = () => {
    if (currentStep < bmcElements.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      setAppState('canvas');
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleRestart = () => {
    if (window.confirm('작성한 내용이 모두 초기화됩니다. 다시 시작하시겠습니까?')) {
      setCanvasData({});
      setAppState('intro');
      setCurrentStep(0);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-blue-200">
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl leading-none">B</span>
            </div>
            <h1 className="text-xl font-bold text-gray-900 tracking-tight">BMC 실습</h1>
          </div>
          {appState === 'steps' && (
            <div className="text-sm font-medium text-gray-500">
              진행률: {Math.round((currentStep / bmcElements.length) * 100)}%
            </div>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <AnimatePresence mode="wait">
          {appState === 'intro' && (
            <motion.div
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-3xl mx-auto text-center pt-12"
            >
              <div className="inline-flex items-center justify-center p-3 bg-blue-100 rounded-2xl mb-6">
                <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200">
                  <span className="text-white font-bold text-4xl leading-none">B</span>
                </div>
              </div>
              <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
                비즈니스 모델 캔버스<br />
                <span className="text-blue-600">마스터하기</span>
              </h2>
              <p className="text-xl text-gray-600 mb-10 leading-relaxed">
                9가지 핵심 요소를 단계별로 작성하고,<br />
                AI 멘토의 피드백을 받아 성공적인 비즈니스 모델을 설계해보세요.
              </p>
              <button
                onClick={handleStart}
                className="inline-flex items-center px-8 py-4 bg-blue-600 text-white font-bold text-lg rounded-full hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 hover:shadow-2xl hover:shadow-blue-300 hover:-translate-y-1"
              >
                <Play className="w-6 h-6 mr-2 fill-current" />
                실습 시작하기
              </button>
            </motion.div>
          )}

          {appState === 'steps' && (
            <StepView
              key={`step-${currentStep}`}
              element={bmcElements[currentStep]}
              currentValue={canvasData[bmcElements[currentStep].id] || ''}
              onSave={handleSaveStep}
              onNext={handleNext}
              onPrev={handlePrev}
              isFirst={currentStep === 0}
              isLast={currentStep === bmcElements.length - 1}
              stepIndex={currentStep}
              totalSteps={bmcElements.length}
            />
          )}

          {appState === 'canvas' && (
            <CanvasView
              key="canvas"
              data={canvasData}
              onRestart={handleRestart}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
