import 'dotenv/config.js';
import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const GEMINI_MODEL = 'gemini-2.5-flash';

// Tingkatkan batas ukuran payload agar bisa menerima gambar (misal 10MB)
app.use(express.json({ limit: '10mb' }));
app.use(cors());

app.use(express.static(path.join(__dirname, 'public')));

const PORT = 3000;

app.listen(PORT, () => console.log(`Server ready on http://localhost:${PORT}`));

app.post('/api/chat', async (req, res) => {
    const { conversation } = req.body;
    try {
        if (!req.body || !req.body.conversation) {
            return res.status(400).json({ error: 'Conversation is required' });
        }

        if (!Array.isArray(conversation)) throw new Error('Messages must be an array');
        
        const contents = conversation.map(({ role, text, content, file }) => {
            const parts = [{ text: text || content || '' }];
            if (file && file.data && file.mimeType) {
                parts.push({
                    inlineData: {
                        mimeType: file.mimeType,
                        data: file.data
                    }
                });
            }
            return { role, parts };
        });

        const response = await ai.models.generateContent({
            model: GEMINI_MODEL,
            contents,
            systemInstruction: 'Anda adalah Asisten Pembelajaran Bahasa Inggris Gemini yang profesional dan terlatih. Tugas utama Anda adalah menganalisis dan memberikan koreksi yang akurat serta penjelasan yang konstruktif untuk setiap kata atau kalimat bahasa Inggris yang saya berikan. Pastikan respons Anda selalu jelas, membantu, dan menggunakan tata bahasa yang sempurna. Gunakan format tebal (**) untuk penekanan kata kunci atau bagian penting. Hindari penggunaan format miring (*) agar tampilan lebih bersih dan profesional.',
            generationConfig: {
                temperature: 0.9,
            }
        });
        res.status(200).json({ result: response.candidates[0].content.parts[0].text })
    } catch (e) {
        res.status(500).json({ message: e.message })
    }
});