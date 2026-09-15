# SMRITI SIH Judge & Evaluator Demonstration Script

Follow this step-by-step walkthrough to demonstrate the full capabilities of **SMRITI (स्मृति)** in under 5 minutes for Smart India Hackathon (SIH) Problem Statement 26003.

---

### Step 1: Landing Page & Problem Context (30 seconds)
1. Open the application at `http://localhost:5173`.
2. Observe the calm healthcare aesthetic:
   - Deep indigo and soft teal palette.
   - High readability typography and high contrast toggle in the top navigation.
   - Prominent attribution: **Ministry of Development of North Eastern Region (MDoNER) • SIH PS 26003**.
3. Scroll through the **6 Core USPs**:
   - 🧠 Adaptive AI Cognitive Games
   - 🗣️ Voice-enabled interaction
   - 🌄 Culturally adaptable NER content
   - 📶 Offline-first functionality
   - 👨‍👩‍👧 Caregiver monitoring
   - 💊 Memory & daily assistance

---

### Step 2: 1-Click Patient Demo Entry (30 seconds)
1. Click **"Try Live Demo (Anita Devi, 68)"** on the Hero section or select **👵 Anita Devi** in the top role switcher.
2. Observe the **Patient Dashboard**:
   - Personalized greeting: *"Good Morning Anita Devi 👋"*
   - Today's Activity metrics: Cognitive Activity Score (78%), 2 activities completed today, 2/4 reminders confirmed.
   - **AI Recommendation Banner:** Explains today's recommended game with explainable reasoning.
   - 4 Big Elderly-Accessible Cards:
     - 🧠 *Play Cognitive Game*
     - 💊 *My Reminders & Meds*
     - 📊 *My Progress*
     - 🗣️ *Voice Assistant*

---

### Step 3: Play Memory Match Game with NER Motifs (60 seconds)
1. Click **"Play Cognitive Game"** or tap the AI Recommended Activity.
2. Select **Memory Match**.
3. Observe the culturally rich symbols from the North East:
   - *Bihu Dhol Drum*, *Assam Tea Leaf*, *Great Hornbill*, *Living Root Bridge*, *Eri Silk*.
4. Flip the cards and match the 3 pairs.
5. On game completion:
   - Notice the celebratory dialog with score and duration.
   - **Real-Time AI Difficulty Recommendation:** Observe the Scikit-learn AI microservice recommending next difficulty (e.g. promoting to Medium) with confidence percentage and plain-language reasoning.

---

### Step 4: Voice Assistant & Reminders (45 seconds)
1. Click the **Voice Assistant (Mic)** button in the top navbar or dashboard.
2. Speak or click the shortcut: *"Read my reminders"* or *"Start attention game"*.
3. Listen to the text-to-speech audio feedback reading pending medicines.
4. Navigate to **"My Reminders & Meds"**:
   - View scheduled items: Morning Blood Pressure (Amlodipine), Hydration, Walk, Tele-Health review.
   - Tap **"Mark Done"** on an item. Observe instant feedback and caregiver synchronization.
   - Tap the speaker icon to hear any reminder read aloud.

---

### Step 5: Caregiver Monitoring & Proactive Alerts (45 seconds)
1. In the top navbar, open the role dropdown and switch to **👨‍👦 Rajesh Sharma (Caregiver)**.
2. Observe the **Caregiver Dashboard**:
   - Overview metrics: Monitored Patients (4), Active Today (2), Reminders Confirmed (88%), Attention Alerts (1).
   - Filter by: *Active*, *Low Activity*, or *Attention Alert*.
   - Click on **Anita Devi** to open the **Patient Detail View**:
     - View the 7-day longitudinal Recharts line chart and domain strength bar chart.
     - Review the non-diagnostic notification log ("Attention recommended").
3. Click **"Generate Progress Report"** to show the print-ready clinical progress summary.

---

### Step 6: Offline-First PWA Demonstration (60 seconds)
1. In Chrome/Edge DevTools (F12) -> **Network Tab**, select **"Offline"**, or turn off Wi-Fi.
2. Notice the prominent top status bar instantly updates:
   - `🟠 Offline — Your progress will sync automatically when reconnected`.
3. Navigate to **Cognitive Activities** -> Play **Pattern Recognition** or **Attention Game**.
4. Complete the activity while completely offline.
5. Notice that the score is successfully calculated and queued in **IndexedDB** (`1 offline record queued`). Zero data loss!
6. In DevTools, set the Network back to **"Online"** (or reconnect Wi-Fi).
7. Observe the status bar immediately show:
   - `🟢 Online & Synchronized` as the offline queue is automatically sent to the backend.

---

### Step 7: Language & Accessibility (30 seconds)
1. Tap the **Language** button in the navbar to switch the entire application to **हिन्दी (Hindi)**.
2. Tap the **Sun / Contrast** toggle to demonstrate **High Contrast Mode** for low-vision elderly users.
3. Open **Profile & Preferences** to test font size scaling (**Large** / **Extra-Large**).
