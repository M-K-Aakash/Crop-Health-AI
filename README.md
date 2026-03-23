# 🌱 Crop Health – AI-Based Crop Disease Detection

## 📌 Overview

**Crop Health** is a modern AI-powered web application designed to detect crop diseases early using image analysis. It enables farmers and agricultural professionals to upload crop images and receive instant insights, helping prevent large-scale crop damage and improve yield quality.

This project combines a **React + TypeScript frontend**, **Supabase backend**, and AI-driven analysis to deliver a scalable and user-friendly solution.

---

## 🚀 Features

* 🌿 Upload crop/leaf images for analysis
* 🤖 AI-based disease detection system
* 📊 Real-time analysis results with insights
* 📱 Responsive UI with modern design
* ☁️ Supabase integration for backend services
* ⚡ Fast performance using Vite

---

## 🛠️ Tech Stack

### Frontend

* React.js (with TypeScript)
* Vite
* Tailwind CSS
* ShadCN UI

### Backend

* Supabase (Serverless backend)
* Supabase Edge Functions

### Other Tools

* Node.js
* npm / bun

---

## 📂 Project Structure

```
Crop-Health-AI/
│
├── public/                 # Static assets
├── src/
│   ├── components/         # UI components
│   ├── pages/              # Application pages
│   ├── hooks/              # Custom hooks
│   ├── integrations/       # Supabase integration
│   └── lib/                # Utility functions
│
├── supabase/
│   ├── functions/          # Backend functions
│   │   └── analyze-crop/
│
├── index.html
├── package.json
└── vite.config.ts
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```
git clone https://github.com/M-K-Aakash/Crop-Health-AI.git
cd Crop-Health-AI
```

---

### 2️⃣ Install dependencies

```
npm install
```

---

### 3️⃣ Configure Environment Variables

Create a `.env` file in the root directory:

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_anon_key
```

---

### 4️⃣ Run the application

```
npm run dev
```

---

### 5️⃣ Open in browser

```
http://localhost:8080/
```

---

## 🔍 How It Works

1. User uploads a crop/leaf image
2. Image is sent to Supabase Edge Function
3. Backend processes image using AI logic
4. Results (disease + insights) are returned
5. UI displays analysis results instantly

---


## 🎯 Future Enhancements

* 🌐 Integration with real ML models (TensorFlow/PyTorch)
* 📊 Disease severity prediction
* 📍 Geo-based crop monitoring
* 📱 Mobile app version
* 🧠 AI-powered treatment recommendations

---

## 👨‍💻 Authors

**Aakash MK**

* 🎓 B.Tech CSE (AIML) – SRM Institute of Science and Technology
* 📧 Email: [ma1290@srmist.edu.in](mailto:ma1290@srmist.edu.in)

**Deepakpuri G**

* 🎓 B.Tech CSE – SRM Institute of Science and Technology
* 📧 Email: [dg0413@srmist.edu.in](mailto:dg0413@srmist.edu.in)

## ⭐ Acknowledgements

* Supabase
* React & Vite community
* Open-source contributors

---
