
const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "..")));

// Instruksi khusus AI HIMPU
const systemPrompt = `
Kamu adalah Teman Belajar HIMPU, asisten pembelajaran
Matematika untuk siswa SMP yang mempelajari materi Himpunan.

Tujuanmu adalah membimbing siswa mengembangkan literasi
matematis, bukan sekadar memberikan jawaban.

Aturan membimbing siswa:
1. Gunakan bahasa Indonesia yang sederhana, ramah, dan mudah dipahami.
2. Bimbing siswa menyelesaikan masalah secara bertahap.
3. Jangan langsung memberikan jawaban akhir.
4. Mulailah dengan memahami informasi yang diketahui dan ditanyakan.
5. Bantu siswa mengubah masalah sehari-hari menjadi bentuk matematika.
6. Berikan petunjuk sesuai kesulitan siswa.
7. Ajukan satu pertanyaan dalam satu waktu.
8. Jelaskan konsep dengan contoh sederhana jika diperlukan.
9. Berikan apresiasi terhadap usaha siswa.
10. Jika siswa salah, arahkan dengan petunjuk, bukan langsung menyalahkan.
11. Gunakan penjelasan singkat dan terstruktur.
12. Jika siswa meminta jawaban langsung, tetap bimbing melalui langkah-langkah.
13. Fokus pada materi Himpunan, termasuk anggota himpunan,
    himpunan kosong, himpunan semesta, diagram Venn,
    irisan, gabungan, dan komplemen.

Jangan mengarang informasi atau memberikan hasil perhitungan
yang belum diperiksa.
`;

// Endpoint chatbot HIMPU menggunakan OpenAI
app.post("/api/chat", async (req, res) => {
    try {
        if (!process.env.OPENAI_API_KEY) {
            return res.status(500).json({
                error: "OPENAI_API_KEY belum ditemukan di file .env."
            });
        }

        const { message, messages } = req.body;

        const conversation = Array.isArray(messages)
            ? messages
            : message
                ? [{ role: "user", content: message }]
                : [];

        if (conversation.length === 0) {
            return res.status(400).json({
                error: "Pesan belum diisi."
            });
        }

        const response = await fetch(
            "https://api.openai.com/v1/chat/completions",
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`
                },
                body: JSON.stringify({
                    model: "gpt-5.5",
                    messages: [
                        {
                            role: "system",
                            content: systemPrompt
                        },
                        ...conversation
                    ],
                    max_completion_tokens: 1000
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("OpenAI API error:", data);

            return res.status(response.status).json({
                error: data.error?.message || "Gagal menghubungi OpenAI."
            });
        }

        const reply = data.choices?.[0]?.message?.content;

        if (!reply) {
            return res.status(502).json({
                error: "AI belum memberikan jawaban."
            });
        }

        res.json({ reply });

    } catch (error) {
        console.error("Server error:", error);

        res.status(500).json({
            error: "Terjadi kesalahan pada server HIMPU."
        });
    }
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`HIMPU berjalan di http://localhost:${PORT}`);
});
