import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Download, RefreshCcw, Lightbulb, Loader2 } from 'lucide-react';
import { bmcElements } from '../data/bmcElements';
import { getBusinessStrategies } from '../lib/gemini';
import Markdown from 'react-markdown';

interface CanvasViewProps {
  data: Record<string, string>;
  onRestart: () => void;
}

export function CanvasView({ data, onRestart }: CanvasViewProps) {
  const [strategies, setStrategies] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const getElement = (id: string) => bmcElements.find(e => e.id === id)!;

  const handleGenerateStrategies = async () => {
    setIsGenerating(true);
    const result = await getBusinessStrategies(data);
    setStrategies(result);
    setIsGenerating(false);
  };

  const CanvasBox = ({ id, className }: { id: string, className?: string }) => {
    const element = getElement(id);
    return (
      <div className={`border border-gray-300 bg-white p-4 flex flex-col ${className}`}>
        <h3 className="font-bold text-gray-800 text-sm mb-2 pb-2 border-b border-gray-100">
          {element.shortName}
        </h3>
        <div className="flex-1 overflow-y-auto text-sm text-gray-600 whitespace-pre-wrap">
          {data[id] || <span className="text-gray-400 italic">작성된 내용이 없습니다.</span>}
        </div>
      </div>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full max-w-7xl mx-auto pb-12"
    >
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">나의 비즈니스 모델 캔버스</h2>
          <p className="text-gray-600">작성하신 9가지 핵심 요소가 모두 모였습니다.</p>
        </div>
        <div className="flex space-x-4">
          <button
            onClick={handleGenerateStrategies}
            disabled={isGenerating}
            className="flex items-center px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            {isGenerating ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Lightbulb className="w-4 h-4 mr-2" />
            )}
            사업 전략 도출
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center px-4 py-2 bg-white border border-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="w-4 h-4 mr-2" />
            PDF 저장
          </button>
          <button
            onClick={onRestart}
            className="flex items-center px-4 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <RefreshCcw className="w-4 h-4 mr-2" />
            다시 시작
          </button>
        </div>
      </div>

      {/* Canvas Grid Layout */}
      <div className="w-full aspect-[1.414/1] min-h-[600px] bg-gray-100 p-4 rounded-2xl shadow-inner overflow-x-auto mb-8">
        <div className="min-w-[1000px] h-full flex flex-col border-2 border-gray-800 bg-gray-800 gap-[2px]">
          {/* Top Half */}
          <div className="flex-1 flex gap-[2px]">
            {/* Key Partnerships */}
            <CanvasBox id="kp" className="flex-1" />
            
            {/* Key Activities & Key Resources */}
            <div className="flex-1 flex flex-col gap-[2px]">
              <CanvasBox id="ka" className="flex-1" />
              <CanvasBox id="kr" className="flex-1" />
            </div>

            {/* Value Propositions */}
            <CanvasBox id="vp" className="flex-1" />

            {/* Customer Relationships & Channels */}
            <div className="flex-1 flex flex-col gap-[2px]">
              <CanvasBox id="cr" className="flex-1" />
              <CanvasBox id="ch" className="flex-1" />
            </div>

            {/* Customer Segments */}
            <CanvasBox id="cs" className="flex-1" />
          </div>

          {/* Bottom Half */}
          <div className="h-1/3 flex gap-[2px]">
            {/* Cost Structure */}
            <CanvasBox id="cost" className="flex-1" />
            
            {/* Revenue Streams */}
            <CanvasBox id="rs" className="flex-1" />
          </div>
        </div>
      </div>

      {/* Strategies Section */}
      {strategies && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-indigo-50 rounded-2xl p-8 border border-indigo-100 shadow-sm"
        >
          <h3 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center">
            <Lightbulb className="w-6 h-6 mr-3 text-indigo-600" />
            AI가 제안하는 3가지 핵심 사업 전략
          </h3>
          <div className="prose prose-indigo max-w-none text-gray-800">
            <Markdown>{strategies}</Markdown>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
}
