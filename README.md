# AI Quiz Generator — Gorkha Model Secondary School

An interactive, bilingual (English & Nepali) AI Quiz Generator built by students of **Gorkha Model Secondary School** (Lamahi-6, Dang, Nepal) for the Annual School Exhibition.

## Overview

Students select their class (1–12), subject, topic, difficulty level, question type, and language. The application calls the **Google Gemini API** from the Express backend to generate structured questions with concise explanations—and automatically falls back to a curated **60+ question offline bank** (`src/data/question-bank.json`) whenever offline or when no API key is configured.

## Key Features

- **School Branded Design**: Deep blue (`#1a237e`), white (`#ffffff`), gold (`#ffd600`), and light blue (`#e3f2fd`) palette with Dark/Light mode toggle.
- **Bilingual UI & Questions**: Switch the entire interface between English and Nepali (नेपाली), and generate quizzes in English, Nepali, or Both.
- **Smart Quiz Taker**: One question at a time, next/previous navigation, question status sidebar, optional countdown timer, progress bar, and submit confirmation dialog.
- **Interactive Analytics & PDF Export**: Score summary with celebration confetti (>80%), performance chart powered by **Chart.js**, answer-by-answer review, and downloadable **jsPDF** report.
- **Exhibition Extras**:
  - **Demo Mode**: Instant Class 8 Science — Photosynthesis (5 Easy MCQs) with a guided tour.
  - **Text-to-Speech**: Reads questions aloud using the Web Speech API.
  - **Print Worksheet**: Print-ready clean CSS formatting.
  - **QR Share Modal**: Exhibition visitors can scan to open on mobile.
  - **Live Nepal Time (NPT +5:45)** clock and optional soft ambient background music.
  - **Quiz History & Leaderboard** saved in `localStorage`.

## How to Run Locally

1. **Install dependencies**:
   ```bash
   npm install
   ```
2. **Configure environment variables** (optional for live AI):
   Copy `.env.example` to `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY="your_gemini_api_key_here"
   ```
   *(If skipped, the app runs seamlessly using the built-in 60+ question offline bank.)*
3. **Start the development server**:
   ```bash
   npm run dev
   ```
4. Open `http://localhost:3000` in your browser.

## Build for Production

```bash
npm run build
npm start
```

## Technologies Used

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide Icons
- **Backend**: Express.js, `@google/genai` (server-side Gemini Interactions API)
- **Visualizations & Export**: Chart.js, jsPDF, QRCode, Canvas Confetti
- **Storage & Audio**: `localStorage`, Web Speech API, Web Audio API

## Project Team (Update with Student Details)

- **Student Lead Developer**: [Student Name], Class 10, Roll No. 01
- **Student UI & Question Bank**: [Student Name], Class 10, Roll No. 02
- **Teacher Mentor**: [Teacher Name], Computer Science Department

## Exhibition Presentation Tips

1. Open on **Demo Mode** so visitors experience a complete 5-question quiz in under 60 seconds.
2. Demonstrate the **English / Nepali** toggle and **Read Aloud** button — judges love accessibility features.
3. Show the **Print Quiz** worksheet and **Download Result PDF** report as practical classroom tools.
4. Keep the **QR Code** modal ready so visitors can try it on their phones.

## Future Improvements

- Teacher dashboard with downloadable class CSV summaries
- Student accounts with cross-device cloud sync
- Image-based diagram questions for Biology and Geometry
