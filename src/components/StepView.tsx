import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Loader2, MessageSquare, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { BMCElement } from '../data/bmcElements';
import { getFeedback } from '../lib/gemini';
import Markdown from 'react-markdown';

interface StepViewProps {
  element: BMCElement;
  currentValue: string;
  onSave: (value: string) => void;
  onNext: () => void;
  onPrev: () => void;
  isFirst: boolean;
  isLast: boolean;
  stepIndex: number;
  totalSteps: number;
}

export function StepView({
  element,
  currentValue,
  onSave,
  onNext,
  onPrev,
  isFirst,
  isLast,
  stepIndex,
  totalSteps
}: StepViewProps) {
  const [inputValue, setInputValue] = useState(currentValue);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Update local state when currentValue changes (e.g., navigating back)
  React.useEffect(() => {
    setInputValue(currentValue);
    setFeedback(null);
  }, [currentValue, element.id]);

  const handleGetFeedback = async () => {
    if (!inputValue.trim()) return;
    setIsLoading(true);
    const result = await getFeedback(element.name, element.description, inputValue);
    setFeedback(result);
    setIsLoading(false);
  };

  const handleNext = () => {
    onSave(inputValue);
    onNext();
  };

  return (
    <motion.div
      key={element.id}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full max-w-3xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden"
    >
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm font-medium text-blue-600 bg-blue-50 px-3 py-1 rounded-full">
            Step {stepIndex + 1} of {totalSteps}
          </span>
          <div className="flex space-x-1">
            {Array.from({ length: totalSteps }).map((_, idx) => (
              <div
                key={idx}
                className={`h-2 w-8 rounded-full ${
                  idx === stepIndex ? 'bg-blue-600' : idx < stepIndex ? 'bg-blue-200' : 'bg-gray-100'
                }`}
              />
            ))}
          </div>
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">{element.name}</h2>
        <p className="text-gray-600 mb-6">{element.description}</p>

        <div className="bg-gray-50 rounded-xl p-6 mb-6 border border-gray-100">
          <h3 className="font-medium text-gray-900 mb-2 flex items-center">
            <MessageSquare className="w-5 h-5 mr-2 text-blue-500" />
            질문
          </h3>
          <p className="text-gray-700">{element.question}</p>
        </div>

        <div className="mb-6">
          <label htmlFor="userInput" className="block text-sm font-medium text-gray-700 mb-2">
            답변 작성
          </label>
          <textarea
            id="userInput"
            rows={5}
            className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow resize-none placeholder:text-gray-400"
            placeholder={element.example}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
          />
        </div>

        <div className="flex justify-end mb-8">
          <button
            onClick={handleGetFeedback}
            disabled={!inputValue.trim() || isLoading}
            className="flex items-center px-6 py-3 bg-indigo-50 text-indigo-700 font-medium rounded-xl hover:bg-indigo-100 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            ) : (
              <MessageSquare className="w-5 h-5 mr-2" />
            )}
            AI 피드백 받기
          </button>
        </div>

        {feedback && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 bg-indigo-50/50 border border-indigo-100 rounded-xl p-6"
          >
            <h3 className="font-medium text-indigo-900 mb-4 flex items-center">
              <CheckCircle2 className="w-5 h-5 mr-2 text-indigo-500" />
              AI 멘토의 피드백
            </h3>
            <div className="prose prose-indigo max-w-none text-gray-700 text-sm">
              <Markdown>{feedback}</Markdown>
            </div>
          </motion.div>
        )}

        <div className="flex items-center justify-between pt-6 border-t border-gray-100">
          <button
            onClick={onPrev}
            disabled={isFirst}
            className="flex items-center px-6 py-3 text-gray-600 font-medium rounded-xl hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            이전
          </button>
          <button
            onClick={handleNext}
            className="flex items-center px-8 py-3 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
          >
            {isLast ? '최종 캔버스 보기' : '다음'}
            {!isLast && <ArrowRight className="w-5 h-5 ml-2" />}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
