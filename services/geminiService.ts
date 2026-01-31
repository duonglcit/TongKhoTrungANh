
import { GoogleGenAI, Type } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const generatePlantDescription = async (plantName: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Hãy viết một đoạn mô tả hấp dẫn và ngắn gọn (khoảng 50 từ) cho cây cảnh có tên: ${plantName}. Bao gồm ý nghĩa phong thủy và cách chăm sóc cơ bản.`,
    });
    return response.text || "Không thể tạo mô tả lúc này.";
  } catch (error) {
    console.error("AI Error:", error);
    return "Lỗi khi kết nối với AI.";
  }
};

export const getBusinessInsights = async (salesData: string): Promise<string> => {
  const ai = getAI();
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Dựa trên dữ liệu bán hàng sau đây của cửa hàng cây cảnh, hãy đưa ra 3 lời khuyên kinh doanh ngắn gọn: ${salesData}`,
    });
    return response.text || "Không có phân tích.";
  } catch (error) {
    console.error("AI Insights Error:", error);
    return "Lỗi phân tích.";
  }
};
