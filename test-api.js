require('dotenv').config();
const { GoogleGenerativeAI } = require('@google/generative-ai');

async function testConnection() {
  try {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello Gemini!");
    console.log("✅ Koneksi Berhasil:", result.response.text());
  } catch (err) {
    console.error("❌ Koneksi Gagal:", err.message);
  }
}
testConnection();