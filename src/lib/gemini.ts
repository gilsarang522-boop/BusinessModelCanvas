import { GoogleGenAI } from '@google/genai';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export async function getFeedback(elementName: string, elementDescription: string, userInput: string) {
  const prompt = `당신은 비즈니스 모델 전문가이자 친절한 멘토입니다.
사용자가 비즈니스 모델 캔버스의 '${elementName}' 항목에 대해 다음과 같이 작성했습니다.

[항목 정의]
${elementDescription}

[사용자 작성 내용]
${userInput}

작성된 내용이 항목의 정의에 잘 부합하는지, 부족한 점은 없는지, 어떻게 개선하면 좋을지 건설적이고 구체적인 피드백을 제공해주세요.
피드백은 너무 길지 않게 핵심만 짚어주시고, 마크다운 형식으로 보기 좋게 작성해주세요.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: prompt,
    });
    return response.text || '피드백을 생성하지 못했습니다.';
  } catch (error) {
    console.error('Gemini API Error:', error);
    return '피드백을 가져오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
  }
}

export async function getBusinessStrategies(canvasData: Record<string, string>) {
  const prompt = `당신은 뛰어난 비즈니스 전략가입니다.
다음은 사용자가 작성한 비즈니스 모델 캔버스의 9가지 핵심 요소입니다.

[고객 세그먼트]: ${canvasData['cs'] || '미작성'}
[가치 제안]: ${canvasData['vp'] || '미작성'}
[채널]: ${canvasData['ch'] || '미작성'}
[고객 관계]: ${canvasData['cr'] || '미작성'}
[수익원]: ${canvasData['rs'] || '미작성'}
[핵심 자원]: ${canvasData['kr'] || '미작성'}
[핵심 활동]: ${canvasData['ka'] || '미작성'}
[핵심 파트너십]: ${canvasData['kp'] || '미작성'}
[비용 구조]: ${canvasData['cost'] || '미작성'}

이 비즈니스 모델을 바탕으로, 이 사업이 시장에서 성공하기 위해 실행해야 할 가장 효과적이고 구체적인 '사업 전략 3가지'를 도출해주세요.
각 전략은 제목과 구체적인 실행 방안으로 구성하여 마크다운 형식으로 보기 좋게 작성해주세요.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3.1-pro-preview',
      contents: prompt,
    });
    return response.text || '전략을 생성하지 못했습니다.';
  } catch (error) {
    console.error('Gemini API Error:', error);
    return '전략을 가져오는 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.';
  }
}
