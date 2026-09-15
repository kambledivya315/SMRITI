import { UserProfile, PatientRecord, GameSession, Reminder, CaregiverAlert } from '../types';

class DataStore {
  public users: Map<string, UserProfile> = new Map();
  public patients: Map<string, PatientRecord> = new Map();
  public gameSessions: GameSession[] = [];
  public reminders: Map<string, Reminder> = new Map();
  public alerts: Map<string, CaregiverAlert> = new Map();

  constructor() {
    this.seedInitialData();
  }

  private seedInitialData() {
    // 1. Users
    const demoPatientUser: UserProfile = {
      id: 'patient-anita-101',
      name: 'Anita Devi',
      email: 'anita.devi@example.org',
      role: 'patient',
      phone: '+91 94350 12345',
      language: 'hi',
      district: 'Kamrup Metropolitan',
      state: 'Assam',
      createdAt: new Date(Date.now() - 30 * 86400000).toISOString(),
    };

    const demoCaregiverUser: UserProfile = {
      id: 'caregiver-rajesh-201',
      name: 'Rajesh Sharma',
      email: 'rajesh.caregiver@example.org',
      role: 'caregiver',
      phone: '+91 98640 54321',
      language: 'hi',
      district: 'Kamrup Metropolitan',
      state: 'Assam',
      createdAt: new Date(Date.now() - 60 * 86400000).toISOString(),
    };

    const demoHealthcareUser: UserProfile = {
      id: 'hcw-dr-priya-301',
      name: 'Dr. Priya Baruah',
      email: 'dr.priya.baruah@health.gov.in',
      role: 'healthcareWorker',
      phone: '+91 94351 98765',
      language: 'en',
      district: 'Guwahati',
      state: 'Assam',
      createdAt: new Date(Date.now() - 90 * 86400000).toISOString(),
    };

    const demoAdminUser: UserProfile = {
      id: 'admin-system-401',
      name: 'NER Health Administrator',
      email: 'admin.ner@smriti.gov.in',
      role: 'admin',
      phone: '+91 91234 56789',
      language: 'en',
      district: 'Shillong',
      state: 'Meghalaya',
      createdAt: new Date(Date.now() - 120 * 86400000).toISOString(),
    };

    this.users.set(demoPatientUser.id, demoPatientUser);
    this.users.set(demoCaregiverUser.id, demoCaregiverUser);
    this.users.set(demoHealthcareUser.id, demoHealthcareUser);
    this.users.set(demoAdminUser.id, demoAdminUser);

    // 2. Patient Record (Anita Devi)
    const anitaPatient: PatientRecord = {
      id: 'patient-anita-101',
      userId: 'patient-anita-101',
      name: 'Anita Devi',
      age: 68,
      gender: 'Female',
      location: 'Guwahati',
      state: 'Assam',
      language: 'hi',
      emergencyContact: {
        name: 'Rajesh Sharma (Son)',
        phone: '+91 98640 54321',
        relation: 'Son / Primary Caregiver',
      },
      caregiverIds: ['caregiver-rajesh-201'],
      assignedWorkerIds: ['hcw-dr-priya-301'],
      cognitiveBaseline: {
        memoryScore: 78,
        attentionScore: 67,
        patternScore: 84,
        routineScore: 72,
        overallScore: 75,
      },
      currentStatus: 'active',
      lastActive: new Date().toISOString(),
    };
    this.patients.set(anitaPatient.id, anitaPatient);

    // Additional fictional patients for Caregiver & Healthcare Worker Dashboards
    const patient2: PatientRecord = {
      id: 'patient-biren-102',
      userId: 'patient-biren-102',
      name: 'Biren Gogoi',
      age: 74,
      gender: 'Male',
      location: 'Jorhat',
      state: 'Assam',
      language: 'en',
      emergencyContact: { name: 'Moni Gogoi', phone: '+91 94350 22334', relation: 'Daughter' },
      caregiverIds: ['caregiver-rajesh-201'],
      assignedWorkerIds: ['hcw-dr-priya-301'],
      cognitiveBaseline: { memoryScore: 62, attentionScore: 58, patternScore: 65, routineScore: 60, overallScore: 61 },
      currentStatus: 'low_activity',
      lastActive: new Date(Date.now() - 3 * 86400000).toISOString(),
    };

    const patient3: PatientRecord = {
      id: 'patient-mary-103',
      userId: 'patient-mary-103',
      name: 'Mary Lyngdoh',
      age: 71,
      gender: 'Female',
      location: 'Shillong',
      state: 'Meghalaya',
      language: 'en',
      emergencyContact: { name: 'David Lyngdoh', phone: '+91 98620 44556', relation: 'Son' },
      caregiverIds: ['caregiver-rajesh-201'],
      assignedWorkerIds: ['hcw-dr-priya-301'],
      cognitiveBaseline: { memoryScore: 54, attentionScore: 52, patternScore: 58, routineScore: 50, overallScore: 53 },
      currentStatus: 'attention_recommended',
      lastActive: new Date(Date.now() - 1 * 86400000).toISOString(),
    };

    const patient4: PatientRecord = {
      id: 'patient-subhash-104',
      userId: 'patient-subhash-104',
      name: 'Subhash Debbarma',
      age: 69,
      gender: 'Male',
      location: 'Agartala',
      state: 'Tripura',
      language: 'hi',
      emergencyContact: { name: 'Rupa Debbarma', phone: '+91 94361 77889', relation: 'Spouse' },
      caregiverIds: ['caregiver-rajesh-201'],
      assignedWorkerIds: ['hcw-dr-priya-301'],
      cognitiveBaseline: { memoryScore: 82, attentionScore: 80, patternScore: 85, routineScore: 88, overallScore: 84 },
      currentStatus: 'active',
      lastActive: new Date(Date.now() - 4 * 3600000).toISOString(),
    };

    this.patients.set(patient2.id, patient2);
    this.patients.set(patient3.id, patient3);
    this.patients.set(patient4.id, patient4);

    // 3. Historical Game Sessions (creating realistic 14-day trends for Anita Devi)
    const now = Date.now();
    const gameTypes: ('memory_match' | 'object_memory' | 'pattern_recognition' | 'attention_game' | 'routine_recall')[] = [
      'memory_match', 'pattern_recognition', 'attention_game', 'routine_recall', 'object_memory'
    ];

    for (let day = 14; day >= 1; day--) {
      const timeOffset = day * 86400000 - (Math.random() * 7200000);
      const scoreVariance = Math.floor(Math.sin(day) * 8);
      const score = Math.min(100, Math.max(55, 75 + scoreVariance + (14 - day)));
      const accuracy = parseFloat((score / 100).toFixed(2));
      const responseTime = parseFloat((12 - (score - 60) * 0.1).toFixed(1));

      this.gameSessions.push({
        id: `sess-anita-${day}`,
        patientId: 'patient-anita-101',
        gameType: gameTypes[day % gameTypes.length],
        difficulty: score > 80 ? 'medium' : 'easy',
        score,
        accuracy,
        responseTime: Math.max(4.5, responseTime),
        attempts: score > 80 ? 1 : 2,
        hintsUsed: score > 75 ? 0 : 1,
        completed: true,
        timestamp: new Date(now - timeOffset).toISOString(),
      });
    }

    // Today's 2 completed sessions
    this.gameSessions.push({
      id: 'sess-anita-today-1',
      patientId: 'patient-anita-101',
      gameType: 'memory_match',
      difficulty: 'easy',
      score: 85,
      accuracy: 0.88,
      responseTime: 7.2,
      attempts: 1,
      hintsUsed: 0,
      completed: true,
      timestamp: new Date(now - 3 * 3600000).toISOString(),
    });

    this.gameSessions.push({
      id: 'sess-anita-today-2',
      patientId: 'patient-anita-101',
      gameType: 'pattern_recognition',
      difficulty: 'medium',
      score: 82,
      accuracy: 0.84,
      responseTime: 8.5,
      attempts: 1,
      hintsUsed: 0,
      completed: true,
      timestamp: new Date(now - 1 * 3600000).toISOString(),
    });

    // 4. Reminders for Anita Devi
    const remindersList: Reminder[] = [
      {
        id: 'rem-1',
        patientId: 'patient-anita-101',
        title: 'Morning Blood Pressure Medicine (Amlodipine 5mg)',
        type: 'medicine',
        time: '08:30',
        repeat: 'daily',
        status: 'completed',
        notes: 'Take with warm water after light breakfast',
        completedAt: new Date(now - 4 * 3600000).toISOString(),
      },
      {
        id: 'rem-2',
        patientId: 'patient-anita-101',
        title: 'Midday Hydration & Herbal Tea',
        type: 'hydration',
        time: '12:00',
        repeat: 'daily',
        status: 'completed',
        notes: 'Drink a full glass of fresh lukewarm water',
        completedAt: new Date(now - 1 * 3600000).toISOString(),
      },
      {
        id: 'rem-3',
        patientId: 'patient-anita-101',
        title: 'Afternoon Memory & Relaxation Exercise',
        type: 'activity',
        time: '16:00',
        repeat: 'daily',
        status: 'pending',
        notes: 'Play 10 minutes of SMRITI cognitive games',
      },
      {
        id: 'rem-4',
        patientId: 'patient-anita-101',
        title: 'Evening Health Wellness Check with Dr. Baruah',
        type: 'appointment',
        time: '18:30',
        date: new Date().toISOString().split('T')[0],
        repeat: 'none',
        status: 'pending',
        notes: 'Community Tele-health review at local Sub-Centre',
      }
    ];

    remindersList.forEach(r => this.reminders.set(r.id, r));

    // 5. Caregiver Alerts
    const alertsList: CaregiverAlert[] = [
      {
        id: 'alert-1',
        caregiverId: 'caregiver-rajesh-201',
        patientId: 'patient-mary-103',
        patientName: 'Mary Lyngdoh',
        type: 'attention_recommended',
        title: 'Engagement Change Detected',
        message: 'Recent activity indicators suggest a lower engagement cadence over the last 48 hours. Supportive check-in recommended.',
        severity: 'medium',
        read: false,
        createdAt: new Date(now - 5 * 3600000).toISOString(),
      },
      {
        id: 'alert-2',
        caregiverId: 'caregiver-rajesh-201',
        patientId: 'patient-biren-102',
        patientName: 'Biren Gogoi',
        type: 'missed_reminder',
        title: 'Scheduled Activity Reminder Pending',
        message: 'Afternoon hydration and movement activity has not been confirmed yet.',
        severity: 'low',
        read: false,
        createdAt: new Date(now - 12 * 3600000).toISOString(),
      },
      {
        id: 'alert-3',
        caregiverId: 'caregiver-rajesh-201',
        patientId: 'patient-anita-101',
        patientName: 'Anita Devi',
        type: 'activity_change',
        title: 'Positive Cognitive Engagement Milestone',
        message: 'Anita completed 2 games with above 80% accuracy this morning. High participation noted!',
        severity: 'low',
        read: true,
        createdAt: new Date(now - 2 * 3600000).toISOString(),
      }
    ];

    alertsList.forEach(a => this.alerts.set(a.id, a));
  }
}

export const store = new DataStore();
