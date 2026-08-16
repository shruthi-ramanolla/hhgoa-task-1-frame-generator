# Hacker House Goa 2026 – Photo Frame Generator 🌴📸

> **Hacker House Goa 2026 – Task #1: Build HHGoa Frame / ID Card Generator**

A web-based photo frame generator created for **Hacker House Goa 2026**.

The application allows builders to upload their photo, customize the official Hacker House Goa frame, add builder details, and download/share their framed photo.

## 🚀 Project Demo

🔗 **Google AI Studio App:**  
https://ai.studio/apps/bd1eb0cc-3911-49b2-bdcb-49caa9545af6

> The project is currently hosted as a Google AI Studio app. A separate production deployment requires billing.

## 📸 Project Preview

The application provides an interactive interface where users can upload their photo, customize the frame, and generate a Hacker House Goa 2026 branded image.

## ✨ Features

- 📸 Upload and preview a personal photo
- 🖼️ Generate a Hacker House Goa 2026 photo frame
- 🎨 Multiple frame themes
- 📐 Multiple aspect ratios:
  - 1:1 Square
  - 4:5 Portrait
  - 9:16 Story
- 👤 Add builder information
- 🏷️ Hacker House Goa 2026 branding
- 📍 Optional Goa location/GPS information
- 🏆 Hacker House Goa Task #1 badge
- 📥 Download the final framed image
- 📱 Instagram sharing workflow
- 💼 LinkedIn sharing support
- 𝕏 X sharing support
- 📋 One-click promotional caption copying
- #️⃣ Mandatory `#FramedInGoa` hashtag support

## 🛠️ Tech Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- HTML Canvas API
- Google AI Studio / Gemini
- Browser APIs for image processing and sharing

## 📂 Project Structure

```text
src/
├── components/
│   ├── ActionAndShare.tsx
│   ├── Footer.tsx
│   ├── FrameEditor.tsx
│   ├── Header.tsx
│   ├── HeroUpload.tsx
│   └── InstagramModal.tsx
│
├── utils/
│   ├── canvasRenderer.ts
│   ├── sampleImages.ts
│   └── sharing.ts
│
├── App.tsx
├── index.css
├── main.tsx
└── types.ts
