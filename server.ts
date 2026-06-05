import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API route to calculate holistic character readings and gifting suggestions via Gemini free model
  app.post("/api/analyze", async (req, res) => {
    try {
      const { name, day, month, year, element, zodiac, canChi, relationType, notes, myProfile } = req.body;

      if (!name || !day || !month) {
        return res.status(400).json({ error: "Thiếu dữ liệu bắt buộc: cần có tên, ngày và tháng sinh." });
      }

      // Check if API key is initialized properly
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === "MY_GEMINI_API_KEY" || apiKey.trim() === "") {
        return res.json({ 
          warning: "Không tìm thấy khóa Gemini API hoạt động. Hệ thống chuyển sang phân tích cục bộ.",
          fallback: true 
        });
      }

      // Lazy initialize GoogleGenAI with recommended config
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      let myProfileText = "";
      if (myProfile) {
        myProfileText = `
- Thông tin của tôi (để đối chiếu):
  + Tên tôi: ${myProfile.name}
  + Giới tính tôi: ${myProfile.gender}
  + Ngày sinh của tôi: ${myProfile.day}/${myProfile.month}${myProfile.year ? `/${myProfile.year}` : ''}
  + Chòm sao của tôi: ${myProfile.zodiac}
  ${myProfile.year ? `+ Mệnh ngũ hành của tôi: Mệnh ${myProfile.element} và Tuổi âm lịch: ${myProfile.canChi || ''}` : ''}
`;
      }

      const prompt = `Bạn là một chuyên gia tâm lý, thần số học, chiêm tinh hoàng đạo phương Tây và phong thủy học phương Đông.
Hãy viết một bài phân tích sâu sắc, chân thực nhất dành cho mối quan hệ có thông tin sau:
- Tên người ấy: ${name}
- Quan hệ với tôi: ${relationType}
- Ngày sinh: ${day}/${month}${year ? `/${year}` : ''}
- Chòm sao (Hoàng Đạo): ${zodiac}
${year ? `- Năm âm lịch (Can Chi): ${canChi}\n- Mệnh Ngũ Hành: ${element}` : ''}
- Ghi chú về sở thích/câu chuyện cá nhân: ${notes || 'Chưa có ghi chú đặc biệt'}
${myProfileText}

Yêu cầu luận giải chi tiết:
1. LUẬN GIẢI CHÂN DUNG TÍNH CÁCH (Khoảng 2-3 đoạn văn dài tinh tế): Hướng phân tích kết hợp đặc trưng cung hoàng đạo ${zodiac} ${year ? `với tinh hoa mệnh ${element} can chi ${canChi}` : ''} để vẽ nên bức tranh thấu hiểu nội tâm, ưu nhược điểm, phong cách sống đời thường và giao tiếp của họ.
${myProfile ? `* ĐẶC BIỆT: Hãy luận giải chi tiết MỨC ĐỘ ĐỒNG ĐIỆU & TƯƠNG HỢP giữa tôi (${myProfile.name}) và họ (${name}) từ góc nhìn sinh khắc ngũ hành và nhóm chòm sao. Chỉ ra 2 điểm mạnh kết nối tự nhiên và 2 xung đột tâm lý tiềm ẩn cần lưu tâm giữa hai người để hỗ trợ đắc lực đắc nhân tâm.` : ''}
2. GỢI Ý 4 Ý TƯỞNG QUÀ TẶNG TINH TẾ & PHÙ HỢP CÁ TÍNH: Đưa ra đúng 4 gợi ý quà mừng độc đáo kèm lời giải thích cụ thể, liên hệ sát sườn với chòm sao ${zodiac} hoặc mệnh khí ngũ hành ${element || 'Kim/Mộc/Thủy/Hỏa/Thổ'}. ${myProfile ? 'Hãy ưu tiên ít nhất 1 món quà mang ý nghĩa bồi đắp sinh khí hoặc gia tăng gắn kết mật thiết giữa hai người.' : ''}

Hãy phản hồi DUY NHẤT dưới định dạng JSON mẫu sau đây (không kèm kí tự \`\`\`json ở đầu/cuối hay bất kỳ văn bản rác nào khác, phải parse JSON được trực tiếp):
{
  "personality": "Bài luận giải chân dung tính cách sâu rộng và luận tương hợp...",
  "giftIdeas": [
    "Ý tưởng 1: Tên quà thể hiện sự tinh tế của chòm sao/bản mệnh - Giải thích kỹ càng lý do tại sao phù hợp.",
    "Ý tưởng 2: Tên quà...",
    "Ý tưởng 3: Tên quà...",
    "Ý tưởng 4: Tên quà..."
  ]
}`;

      // Model selected based on guidelines for Basic Text Tasks & Simple Q&A: 'gemini-3.5-flash'
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const responseText = response.text || "";
      
      // Clean potential markdown output blocks if the model didn't obey constraints
      let cleanText = responseText;
      if (cleanText.includes("```json")) {
        cleanText = cleanText.split("```json")[1].split("```")[0];
      } else if (cleanText.includes("```")) {
        cleanText = cleanText.split("```")[1].split("```")[0];
      }
      
      try {
        const parsedData = JSON.parse(cleanText.trim());
        return res.json(parsedData);
      } catch (jsonErr) {
        console.error("Failed to parse JSON response from Gemini, raw response was:", responseText);
        // Soft fallback keeping the text representation preserved
        return res.json({
          personality: responseText,
          giftIdeas: [
            `Vật phẩm phong thủy chiêu tài sinh khí may mắn hợp hành mệnh ${element || 'Kim/Mộc/Thủy/Hỏa/Thổ'}`,
            `Bộ quà tặng mang phong cách nghệ thuật tinh xảo tương ứng chòm sao ${zodiac}`,
            "Trải nghiệm tự thiết kế cá nhân hóa tinh tế thủ công",
            "Sổ tay nhật ký handmade lưu giữ dấu ấn những khoảnh khắc gắn kết"
          ]
        });
      }

    } catch (error: any) {
      console.error("Lỗi khi kết nối Gemini API:", error);
      res.status(500).json({ error: error.message || "Lỗi nội bộ máy chủ khi phân tích tính cách." });
    }
  });

  // Vite middleware or production static asset server setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    // Production serving static files out of /dist
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running beautifully at http://localhost:${PORT}`);
  });
}

startServer();
