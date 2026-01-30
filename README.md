# 🚀 Gemini Multimodal Chatbot

![GitHub last commit](https://img.shields.io/github/last-commit/username/gemini-chatbot)
![GitHub stars](https://img.shields.io/github/stars/username/gemini-chatbot?style=social)
![License](https://img.shields.io/badge/License-MIT-green.svg)
![Python](https://img.shields.io/badge/Python-3.10%2B-blue.svg)
![Gemini](https://img.shields.io/badge/AI-Gemini%201.5%20Flash-orange)

Chatbot cerdas masa depan yang mengintegrasikan model **Gemini 1.5 Flash** untuk pemrosesan teks, gambar, dan dokumen dalam satu antarmuka yang intuitif.

---

## 📌 Daftar Isi
- [Tentang Proyek](#tentang-proyek)
- [Fitur Utama](#fitur-utama)
- [Teknologi yang Digunakan](#teknologi-yang-digunakan)
- [Arsitektur & Logika](#arsitektur--logika)
- [Instalasi](#instalasi)
- [Penggunaan](#penggunaan)
- [Kontribusi](#kontribusi)
- [Lisensi](#lisensi)

---

## 📖 Tentang Proyek
Proyek ini dirancang untuk menyelesaikan masalah keterbatasan AI teks tradisional. Dengan memanfaatkan kemampuan **Multimodal Reasoning**, chatbot ini mampu memahami konteks visual dari gambar atau dokumen teknis yang diunggah, memberikan jawaban yang jauh lebih akurat dan relevan.

---

## ✨ Fitur Utama
* **Multimodal Input**: Menganalisis gambar (OCR, deskripsi, konteks) dan dokumen PDF.
* **Contextual Memory**: Mengelola sejarah percakapan agar respon tetap relevan.
* **Parameter Control**: Pengaturan *Temperature* dan *Token Limit* secara dinamis.
* **Safety Guardrails**: Filter konten otomatis sesuai standar keamanan AI.
* **Real-time Streaming**: Output teks yang muncul secara bertahap (Smooth UX).

---

## 🛠 Teknologi yang Digunakan

| Komponen | Teknologi | Peran Utama |
| :--- | :--- | :--- |
| **LLM Engine** | Google Gemini 1.5 | Reasoning, Vision, & NLP |
| **Backend** | Python 3.10+ | Logic integration & API management |
| **Frontend** | Streamlit | Responsive Web UI |
| **Processing** | Pillow / PyPDF2 | Image & Document handling |
| **Security** | Dotenv | Environment Variable Management |

---

## 🏗 Arsitektur & Logika
Aplikasi ini mengikuti alur kerja asinkronus yang terstruktur:


1. **Preprocessing**: Input divalidasi dan dikonversi ke format yang didukung Google AI.
2. **Context Injection**: Menyisipkan instruksi sistem untuk mendefinisikan persona asisten.
3. **Chat Session**: Mengelola state percakapan secara asinkron.
4. **Streaming**: Mengalirkan respon teks ke UI tanpa jeda yang lama.

---

## 🚀 Instalasi

### 1. Prasyarat
* Instal [Python 3.10+](https://www.python.org/).
* Dapatkan API Key di [Google AI Studio](https://aistudio.google.com/).

### 2. Kloning & Persiapan Lingkungan
```bash
# Clone repositori ini
git clone https://github.com/username/gemini-chatbot.git
cd gemini-chatbot

# Buat dan aktifkan Virtual Environment
python -m venv venv
source venv/bin/activate  # Untuk Linux/macOS
# venv\Scripts\activate   # Untuk Windows

# 3. Instalasi Dependensi
pip install -r requirements.txt

# 4. Konfigurasi API Key
# Buat file .env di root direktori proyek Anda dan tambahkan kunci API:
echo "GOOGLE_API_KEY='MASUKKAN_API_KEY_ANDA_DISINI'" > .env
💻 Penggunaan
Jalankan perintah berikut untuk memulai server lokal:

Bash
streamlit run app.py
Aplikasi akan otomatis terbuka di browser Anda pada alamat: http://localhost:8501

Contoh Skenario Penggunaan:

Analisis Data: Unggah grafik penjualan dan tanya "Apa tren utama yang terlihat?"

Debugging Kode: Unggah screenshot error dan tanya "Bagaimana solusi memperbaikinya?"

🤝 Kontribusi
Kami sangat menghargai kontribusi Anda!

Fork repositori ini.

Buat branch fitur baru (git checkout -b feature/NamaFitur).

Commit perubahan Anda (git commit -m 'Menambahkan fitur XYZ').

Push ke branch Anda (git push origin feature/NamaFitur).

Buka Pull Request.

📜 Lisensi
Proyek ini dilisensikan di bawah MIT License. Lihat file LICENSE untuk informasi detail.

Dibuat dengan ❤️ oleh [Nama Anda]
