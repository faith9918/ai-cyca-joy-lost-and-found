const { GoogleGenerativeAI } = require("@google/generative-ai");

// 모델 설정
const MODEL_NAME = "gemini-1.5-flash"; 

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  const { mode, text } = req.body;
  const apiKey = process.env.GOOGLE_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API Key가 설정되지 않았습니다.' });
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: MODEL_NAME });

    const prompt = `
      당신은 학교 내 분실물 사건을 해결하는 전문 AI 탐정입니다.
      다음은 ${mode === 'lost' ? '물건을 잃어버린' : '분실물을 습득한'} 사용자의 설명입니다:
      "${text}"

      위 내용을 분석하여 반드시 아래의 JSON 포맷으로만 답변하세요. 다른 설명은 생략하십시오.
      {
        "category": "카테고리 (전자기기, 의류, 학용품, 지갑/현금 등)",
        "keywords": ["핵심키워드1", "특징2", "색상3"],
        "inferredLocation": "추론된 구체적인 장소나 시간대",
        "advice": "탐정 콘셉트의 해결 단서 및 행동 지침 (정중하고 전문적인 말투)"
      }
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    let jsonText = response.text().replace(/```json|```/g, "").trim();
    
    const analysisResult = JSON.parse(jsonText);
    return res.status(200).json(analysisResult);

  } catch (error) {
    console.error("AI Analysis Error:", error);
    return res.status(500).json({ error: 'AI 분석 중 오류가 발생했습니다.' });
  }
}