# SMRITI (स्मृति) — AI-Powered Cognitive Care & Memory Assistance Platform

[![SIH Problem Statement 26003](https://img.shields.io/badge/SIH%202024-Problem%20Statement%2026003-blue)](https://sih.gov.in/)
[![Theme](https://img.shields.io/badge/Theme-MedTech%20%2F%20BioTech%20%2F%20HealthTech-teal)](#)
[![Ministry](https://img.shields.io/badge/Organization-MDoNER-orange)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **"AI-Based Cognitive Gaming and Memory Assistance Platform for Elderly Dementia Patients in North Eastern Region (NER)"**  
> **Organization:** Ministry of Development of North Eastern Region (MDoNER)  
> **Theme:** MedTech / BioTech / HealthTech  

---

## 1. Executive Summary

**SMRITI** (also titled **ManasMitra**) is a comprehensive, production-style, accessible full-stack web application developed to empower elderly citizens and early-stage dementia patients in the remote hill districts of North East India. 

Addressing challenges of intermittent connectivity, cultural alienation, and cognitive fatigue, SMRITI pairs **5 playable cognitive games with North Eastern cultural motifs**, **hands-free Web Speech voice assistance**, **offline-first PWA IndexedDB synchronization**, and **supportive caregiver monitoring**.

---

## 2. Six Core USPs

1. **🧠 Adaptive AI Cognitive Calibration:** Hybrid rule-based & Scikit-learn Random Forest model dynamically personalizes game difficulty and balances cognitive domains based on response speed, accuracy, and latency.
2. **🗣️ Hands-Free Voice Assistant:** Web Speech API integration (Speech-to-Text & Text-to-Speech) in English and Hindi with graceful text input fallback.
3. **🌄 North Eastern Cultural Adaptation:** Engaging memories through culturally meaningful heritage motifs (Assam tea leaves, Hornbill, Bihu Dhol, Living Root Bridge, Manipuri Pena lute, Muga silk) across all 8 NER states.
4. **📶 Offline-First PWA Synchronization:** Service Worker caching + IndexedDB local queue guarantees zero data loss during power or telecom blackouts. Auto-synchronizes with backend upon reconnection.
5. **👨‍👩‍👧 Proactive Caregiver & Community Health Monitoring:** Real-time visibility into medication adherence and cognitive engagement without delivering alarmist or anxiety-inducing diagnoses.
6. **💊 Daily Memory & Medication Assistant:** Large-touch reminder tracker for medicines, hydration, garden strolls, and community tele-health reviews with spoken voice announcements.

---

## 3. Technology Stack

- **Frontend:** React 18, Vite, TypeScript, Tailwind CSS, React Router DOM, Lucide React, Recharts, Framer Motion, Service Worker (PWA), IndexedDB.
- **Backend:** Node.js, Express.js, TypeScript, CORS, Dotenv.
- **AI Microservice:** Python 3.13, FastAPI, Scikit-learn (RandomForestClassifier), NumPy, Pandas, Pydantic, Uvicorn.
- **Database & Security:** Cloud Firestore, Firebase Authentication, granular `firestore.rules` preventing unauthorized cross-patient data access, with built-in zero-friction local fallback store.

---

## 4. Project Structure

```
my-first-project/
├── frontend/                     # React + Vite + TypeScript PWA
│   ├── public/
│   │   ├── manifest.json         # PWA Manifest
│   │   ├── sw.js                 # Service Worker (Offline Cache)
│   │   └── favicon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/           # Button, Card, Modal, StatCard, Badge, OfflineBanner
│   │   │   ├── layout/           # Navbar, Sidebar, Footer
│   │   │   └── voice/            # VoiceAssistantModal
│   │   ├── contexts/             # AuthContext, LanguageContext, AccessibilityContext
│   │   ├── data/                 # en.json, hi.json, culturalContent.json, seedDemoData.ts
│   │   ├── games/                # GameEngine.ts + 5 Playable Games
│   │   │   ├── MemoryMatch.tsx
│   │   │   ├── ObjectMemory.tsx
│   │   │   ├── PatternRecognition.tsx
│   │   │   ├── AttentionGame.tsx
│   │   │   └── RoutineRecall.tsx
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx   # 13-section healthcare showcase
│   │   │   ├── LoginPage.tsx     # 1-Click Judge Demo Selector
│   │   │   ├── PrivacyPolicy.tsx # Non-diagnostic disclaimer & ethics
│   │   │   ├── patient/          # Dashboard, Games, Reminders, Progress, Profile
│   │   │   ├── caregiver/        # Dashboard, PatientDetailView, Alerts, Reports
│   │   │   ├── healthcare/       # HealthcareDashboard
│   │   │   └── admin/            # AdminDashboard
│   │   ├── services/             # api.ts, offlineSync.ts, voiceService.ts
│   │   ├── types/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   └── package.json
│
├── backend/                      # Node.js + Express REST API
│   ├── src/
│   │   ├── config/               # Environment configuration
│   │   ├── controllers/          # Auth, Patient, Game, Reminder, Alert, AI proxy
│   │   ├── routes/               # Modular Express routes
│   │   ├── services/             # In-memory store, AI fallback heuristic
│   │   ├── types/
│   │   └── server.ts             # Port 5000 API server
│   └── package.json
│
├── ai-service/                   # Python FastAPI AI Microservice
│   ├── app/
│   │   ├── models/               # Scikit-learn RandomForest difficulty model
│   │   ├── schemas/              # Pydantic validation schemas
│   │   ├── services/             # Domain balance recommendation engine
│   │   └── main.py               # Port 8000 FastAPI server
│   └── requirements.txt
│
├── firebase/
│   ├── firestore.rules           # Production role-based security rules
│   └── firestore.indexes.json    # Composite query indexes
│
├── docs/
│   ├── architecture.md           # Deep-dive system architecture
│   └── sih_demo_guide.md         # Step-by-step judge demonstration script
│
└── package.json                  # Root orchestration scripts
```

---

## 5. Quick Startup Instructions

### Prerequisites
- **Node.js:** v18 or higher (v22 tested)
- **Python:** v3.10 or higher (v3.13 tested)

### 1. Run Frontend Web App
```bash
cd frontend
npm install
npm run dev
```
*Frontend runs at `http://localhost:5173`.*

### 2. Run Backend REST API
```bash
cd backend
npm install
npm run dev
```
*Backend runs at `http://localhost:5000`.*

### 3. Run Python AI Microservice
```bash
cd ai-service
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
*AI Microservice runs at `http://localhost:8000` (Docs at `http://localhost:8000/docs`).*

> **Dual-Mode Zero-Friction Feature:** If the Python AI service or backend is not started, the frontend automatically executes its built-in client-side heuristics and IndexedDB storage so evaluators can test the entire platform without any configuration!

---

## 6. Demo Accounts (No Password Required)

Select any profile directly from the top navigation dropdown or login page:

| Role | Name | Description | Default Landing |
| :--- | :--- | :--- | :--- |
| **Patient** | Anita Devi (68) | Elderly patient in Kamrup, Assam | `/patient/dashboard` |
| **Caregiver** | Rajesh Sharma | Son & primary caregiver for 4 elders | `/caregiver/dashboard` |
| **Healthcare Worker** | Dr. Priya Baruah | Community Health Officer (CHO) | `/healthcare/dashboard` |
| **Administrator** | NER Administrator | Regional health system supervisor | `/admin/dashboard` |

---

## 7. Five Playable Cognitive Games

1. **Memory Match:** Card-flip pairing based on North Eastern symbols (Bihu Dhol, Assam Tea, Hornbill, Orchids). Levels: Easy (6 cards), Medium (12 cards), Hard (18 cards).
2. **Object Memory:** 6-second visual memorization followed by delayed recognition among distractors.
3. **Pattern Recognition:** Algorithmic sequence completion (motifs, shapes, colors).
4. **Attention Game:** Visual odd-one-out discrimination matrix testing focus and latency.
5. **Daily Routine Recall:** Chronological reordering of healthy daily activities.

---

## 8. Statutory Medical & Clinical Disclaimer

> **IMPORTANT:**  
> SMRITI is an assistive cognitive stimulation and daily memory management platform. **It is not a diagnostic device and does not replace medical consultation, diagnosis, or clinical neurological treatment.** All scoring is supportive and aimed at encouraging gentle mental vitality.
