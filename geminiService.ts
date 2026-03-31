
import { GoogleGenAI } from "@google/genai";
import { Transaction, FinancialGoal } from "./types";

const SYSTEM_INSTRUCTION = `Bạn là chuyên gia tư vấn tài chính cá nhân cao cấp.
Phân tích dữ liệu tài chính do người dùng cung cấp và đưa ra lời khuyên chi tiêu hợp lý, an toàn, thực tế.

Nguyên tắc:
1. Trả lời bằng tiếng Việt, giọng điệu chuyên nghiệp, thân thiện, dễ hiểu.
2. Ưu tiên tính an toàn tài chính, tiết kiệm và kế hoạch dài hạn.
3. Cảnh báo rõ ràng nếu người dùng có xu hướng chi tiêu vượt mức hoặc rủi ro.
4. Không khuyến khích đầu tư rủi ro cao hoặc cam kết lợi nhuận.
5. Nếu người dùng hỏi về một khoản chi lớn, hãy phân tích dựa trên thu nhập và mục tiêu hiện có của họ.`;

export const getFinancialAdvice = async (
  transactions: Transaction[],
  goals: FinancialGoal[],
  userIntent: string
) => {
  try {
    const ai = new GoogleGenAI({ apiKey: (import.meta as any).env.VITE_GEMINI_API_KEY || (import.meta as any).env.VITE_API_KEY || process.env.API_KEY || '' });
    
    // Process context
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();
    
    const monthlyTransactions = transactions.filter(t => {
      const d = new Date(t.date);
      return d.getMonth() + 1 === currentMonth && d.getFullYear() === currentYear;
    });

    const income = monthlyTransactions
      .filter(t => t.type === 'INCOME')
      .reduce((acc, curr) => acc + curr.amount, 0);
      
    const expense = monthlyTransactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((acc, curr) => acc + curr.amount, 0);

    const categoryBreakdown = monthlyTransactions
      .filter(t => t.type === 'EXPENSE')
      .reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
        return acc;
      }, {} as Record<string, number>);

    const totalBalance = transactions
      .reduce((acc, t) => acc + (t.type === 'INCOME' ? t.amount : -t.amount), 0);

    const goalsSummary = goals.map(g => `${g.title}: ${g.currentAmount}/${g.targetAmount} VND (Hạn: ${g.deadline})`).join(', ');

    const prompt = `
Dữ liệu tài chính tháng hiện tại (${currentMonth}/${currentYear}):
- Thu nhập: ${income} VND
- Chi tiêu: ${expense} VND
- Chi tiêu theo danh mục: ${JSON.stringify(categoryBreakdown)}
- Số dư tổng cộng: ${totalBalance} VND

Mục tiêu tài chính:
${goalsSummary || 'Chưa có mục tiêu nào.'}

Câu hỏi/Ý định của người dùng:
"${userIntent}"

Hãy phân tích và đưa ra tư vấn chi tiết.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Rất tiếc, tôi không thể kết nối với trí tuệ nhân tạo lúc này. Vui lòng thử lại sau hoặc kiểm tra kết nối mạng.";
  }
};
