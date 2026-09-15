# SMRITI Architecture & Technical Design

**SMRITI (स्मृति)** is an accessible, AI-powered cognitive care and daily memory assistance web application designed for elderly users and early-stage dementia patients in the North Eastern Region (NER) of India, answering SIH Problem Statement 26003 (Ministry of Development of North Eastern Region — MDoNER).

## 1. System Topology

```
+-----------------------------------------------------------------------+
|                           User Client (PWA)                           |
|  - React 18 + Vite + TypeScript + Tailwind CSS                        |
|  - Service Worker (Cache-first for static assets)                     |
|  - IndexedDB Sync Queue for offline game sessions & reminders         |
|  - Web Speech API for hands-free voice commands                       |
|  - English & Hindi Multilingual Localization                          |
+-----------------------------------------------------------------------+
                                  |
                                  | HTTP / JSON REST
                                  v
+-----------------------------------------------------------------------+
|                    Node.js Express Backend (Port 5000)                |
|  - Role-Based Access Control (Patient, Caregiver, HCW, Admin)         |
|  - Game Telemetry Ingestion & Analytics Aggregator                    |
|  - Reminders CRUD & Automated Caregiver Alert Engine                  |
|  - Safe Deterministic Heuristic Fallback for AI Recommendations       |
|  - Firestore Dual Mode (Cloud Firestore or In-Memory Demo Store)       |
+-----------------------------------------------------------------------+
                |                                      |
                | Firebase Admin SDK                   | HTTP Proxy
                v                                      v
+-------------------------------+      +-------------------------------+
|      Cloud Firestore          |      |  Python AI Microservice       |
|  - Role-secured collections   |      |  - FastAPI (Port 8000)        |
|  - firestore.rules security   |      |  - Scikit-learn Random Forest |
|  - gameSessions, reminders    |      |  - Adaptive Difficulty        |
|  - alerts, progress, users    |      |  - Domain Balance Recommender |
+-------------------------------+      +-------------------------------+
```

## 2. Five Cognitive Game Modules
1. **Memory Match:** Card-flip pairing based on North Eastern symbols (Bihu Dhol, Assam Tea, Hornbill, Orchids). Levels: Easy (6 cards), Medium (12 cards), Hard (18 cards).
2. **Object Memory:** Timed visual memorization (6 seconds) followed by delayed recognition among distractors.
3. **Pattern Recognition:** Sequence completion (visual symbols, colors, shapes) with progressive algorithmic scaling.
4. **Attention Game:** Matrix visual odd-one-out testing focused attention and target discrimination latency.
5. **Daily Routine Recall:** Reconstructs everyday healthy routines (morning tea, medicine, walking, lunch) in chronological order.

## 3. Adaptive AI Calibration
- **Feature Vector:** `[score, accuracy, responseTime, attempts, currentDifficulty]`
- **Classification:** Predicts optimal difficulty tier (easy, medium, hard) with confidence percentage and human-explainable rationale.
- **Safety Heuristic:** Follows non-punitive elderly UX guidelines. If accuracy drops below 60%, the system steps down difficulty to prevent anxiety or distress.

## 4. Offline Resilience & Sync Protocol
- Service worker caches core HTML, CSS, JavaScript, and asset bundles.
- Offline game results are written atomically to IndexedDB (`offline_sessions`).
- An event listener for `online` triggers batch flushing with deduplication (`syncedFromOffline: true`).
