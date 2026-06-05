import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";

dotenv.config();

type AnalyzeResponse = {
  personality: string;
  giftIdeas: string[];
};

type AiProviderConfig = {
  apiUrl: string;
  apiKey: string;
  model: string;
  authHeader: string;
  authScheme: string;
  referer?: string;
  title?: string;
};

function getAiProviderConfig(): AiProviderConfig {
  const apiUrl = process.env.LLMGATE_API_URL?.trim() || "https://llmgate.app/v1/chat/completions";
  const apiKey = process.env.LLMGATE_API_KEY?.trim() || "";
  const model = process.env.LLMGATE_MODEL?.trim() || "gpt-5.4-mini";
  const authHeader = process.env.LLMGATE_AUTH_HEADER?.trim() || "Authorization";
  const authScheme = process.env.LLMGATE_AUTH_SCHEME?.trim() || "Bearer";
  const referer = process.env.LLMGATE_REFERER?.trim();
  const title = process.env.LLMGATE_TITLE?.trim() || "QLQH";

  if (!apiKey || apiKey === "MY_LLMGATE_API_KEY") {
    throw new Error("LLMGATE_API_KEY chưa được cấu hình.");
  }

  return { apiUrl, apiKey, model, authHeader, authScheme, referer, title };
}

function buildProviderHeaders(config: AiProviderConfig): Record<string, string> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    [config.authHeader]: config.authScheme ? `${config.authScheme} ${config.apiKey}` : config.apiKey,
  };

  if (config.referer) {
    headers["HTTP-Referer"] = config.referer;
  }

  if (config.title) {
    headers["X-Title"] = config.title;
  }

  return headers;
}

async function callLlmGate(prompt: string): Promise<AnalyzeResponse> {
  const config = getAiProviderConfig();

  const response = await fetch(config.apiUrl, {
    method: "POST",
    headers: buildProviderHeaders(config),
    body: JSON.stringify({
      model: config.model,
      temperature: 0.7,
      messages: [
        {
          role: "system",
          content: "Bạn là trợ lý phân tích quan hệ cá nhân. Luôn trả về JSON hợp lệ, không markdown, không giải thích thêm ngoài JSON."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      response_format: { type: "json_object" }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`LLMGate API lỗi ${response.status}: ${errorText}`);
  }

  const payload = await response.json();
  const responseText = payload?.choices?.[0]?.message?.content || "";

  let cleanText = responseText;
  if (cleanText.includes("```json")) {
    cleanText = cleanText.split("```json")[1].split("```")[0];
  } else if (cleanText.includes("```")) {
    cleanText = cleanText.split("```")[1].split("```")[0];
  }

  const parsed = JSON.parse(cleanText.trim());
  return {
    personality: typeof parsed.personality === "string" ? parsed.personality : "",
    giftIdeas: Array.isArray(parsed.giftIdeas) ? parsed.giftIdeas.slice(0, 4) : []
  };
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  app.post("/api/analyze", async (req, res) => {
    try {
      const { name, day, month, year, element, zodiac, canChi, relationType, notes, myProfile } = req.body;

      if (!name || !day || !month) {
        return res.status(400).json({ error: "Thiếu dữ liệu bắt buộc: cần có tên, ngày và tháng sinh." });
      }

      try {
        getAiProviderConfig();
      } catch {
        return res.json({
          warning: "Không tìm thấy cấu hình LLMGate API hoạt động. Hệ thống chuyển sang phân tích cục bộ.",
          fallback: true
        });
      }

      let myProfileText = "";
      if (myProfile) {
        myProfileText = `
- Thông tin của tôi (để đối chiếu):
  + Tên tôi: ${myProfile.name}
  + Giới tính tôi: ${myProfile.gender}
  + Ngày sinh của tôi: ${myProfile.day}/${myProfile.month}${myProfile.year ? `/${myProfile.year}` : ""}
  + Chòm sao của tôi: ${myProfile.zodiac}
  ${myProfile.year ? `+ Mệnh ngũ hành của tôi: Mệnh ${myProfile.element} và Tuổi âm lịch: ${myProfile.canChi || ""}` : ""}
`;
      }

      const prompt = `Bạn là một chuyên gia tâm lý, thần số học, chiêm tinh hoàng đạo phương Tây và phong thủy học phương Đông.
Hãy viết một bài phân tích sâu sắc, chân thực nhất dành cho mối quan hệ có thông tin sau:
- Tên người ấy: ${name}
- Quan hệ với tôi: ${relationType}
- Ngày sinh: ${day}/${month}${year ? `/${year}` : ""}
- Chòm sao (Hoàng Đạo): ${zodiac}
${year ? `- Năm âm lịch (Can Chi): ${canChi}\n- Mệnh Ngũ Hành: ${element}` : ""}
- Ghi chú về sở thích/câu chuyện cá nhân: ${notes || "Chưa có ghi chú đặc biệt"}
${myProfileText}

Yêu cầu luận giải chi tiết:
1. LUẬN GIẢI CHÂN DUNG TÍNH CÁCH (Khoảng 2-3 đoạn văn dài tinh tế): Hướng phân tích kết hợp đặc trưng cung hoàng đạo ${zodiac} ${year ? `với tinh hoa mệnh ${element} can chi ${canChi}` : ""} để vẽ nên bức tranh thấu hiểu nội tâm, ưu nhược điểm, phong cách sống đời thường và giao tiếp của họ.
${myProfile ? `* ĐẶC BIỆT: Hãy luận giải chi tiết MỨC ĐỘ ĐỒNG ĐIỆU & TƯƠNG HỢP giữa tôi (${myProfile.name}) và họ (${name}) từ góc nhìn sinh khắc ngũ hành và nhóm chòm sao. Chỉ ra 2 điểm mạnh kết nối tự nhiên và 2 xung đột tâm lý tiềm ẩn cần lưu tâm giữa hai người để hỗ trợ đắc lực đắc nhân tâm.` : ""}
2. GỢI Ý 4 Ý TƯỞNG QUÀ TẶNG TINH TẾ & PHÙ HỢP CÁ TÍNH: Đưa ra đúng 4 gợi ý quà mừng độc đáo kèm lời giải thích cụ thể, liên hệ sát sườn với chòm sao ${zodiac} hoặc mệnh khí ngũ hành ${element || "Kim/Mộc/Thủy/Hỏa/Thổ"}. ${myProfile ? "Hãy ưu tiên ít nhất 1 món quà mang ý nghĩa bồi đắp sinh khí hoặc gia tăng gắn kết mật thiết giữa hai người." : ""}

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

      const analyzed = await callLlmGate(prompt);
      return res.json(analyzed);
    } catch (error: any) {
      console.error("Lỗi khi kết nối LLMGate API:", error);
      res.status(500).json({ error: error.message || "Lỗi nội bộ máy chủ khi phân tích tính cách." });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server is running beautifully at http://localhost:${PORT}`);
  });
}

startServer();
