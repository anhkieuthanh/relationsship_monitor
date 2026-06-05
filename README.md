<div align="center">
  <h1>QLQH / Relationship Monitor</h1>
</div>

# Run locally

Prerequisites: Node.js

1. Install dependencies:
   `npm install`
2. Create `.env.local` from `.env.example`
3. Set `OPENROUTER_API_KEY` in `.env.local`
4. Optional: set `OPENROUTER_MODEL` if anh muốn đổi model
5. Run the app:
   `npm run dev`

## AI provider

App đã được đổi từ Google Gemini sang third-party API qua OpenRouter.
Server dùng endpoint `POST /api/analyze` để gọi model chat và trả về JSON gồm:
- `personality`
- `giftIdeas`

Nếu thiếu `OPENROUTER_API_KEY`, app tự fallback sang phân tích cục bộ.

## Rule bật app

App chỉ nên được chạy khi anh nói rõ một câu như:
- `bật QLQH`
- `mở QLQH`
- `chạy relationsship_monitor`

Ngoài các câu đó thì không tự khởi động app.
