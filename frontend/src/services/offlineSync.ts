import { GameSessionRecord } from '../types';

const DB_NAME = 'smriti_offline_db';
const DB_VERSION = 1;
const STORE_SESSIONS = 'offline_sessions';
const STORE_REMINDERS = 'offline_reminders';

// Open IndexedDB database
function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!('indexedDB' in window)) {
      return reject(new Error('IndexedDB not supported'));
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_SESSIONS)) {
        db.createObjectStore(STORE_SESSIONS, { keyPath: 'id' });
      }
      if (!db.objectStoreNames.contains(STORE_REMINDERS)) {
        db.createObjectStore(STORE_REMINDERS, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Queue game session in IndexedDB when offline
 */
export async function queueOfflineSession(session: GameSessionRecord): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_SESSIONS, 'readwrite');
    const store = tx.objectStore(STORE_SESSIONS);
    session.syncedFromOffline = false;
    store.put(session);

    return new Promise((resolve, reject) => {
      tx.oncomplete = () => {
        console.log('[OfflineSync] Session queued in IndexedDB:', session.id);
        notifySyncQueueChanged();
        resolve();
      };
      tx.onerror = () => reject(tx.error);
    });
  } catch (err) {
    console.warn('[OfflineSync] IndexedDB write fallback to localStorage', err);
    try {
      const pending = JSON.parse(localStorage.getItem('smriti_offline_queue') || '[]');
      if (!pending.find((s: any) => s.id === session.id)) {
        pending.push(session);
        localStorage.setItem('smriti_offline_queue', JSON.stringify(pending));
        notifySyncQueueChanged();
      }
    } catch {}
  }
}

/**
 * Retrieve all pending offline sessions
 */
export async function getPendingSessions(): Promise<GameSessionRecord[]> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_SESSIONS, 'readonly');
    const store = tx.objectStore(STORE_SESSIONS);
    const req = store.getAll();

    return new Promise((resolve) => {
      req.onsuccess = () => resolve(req.result || []);
      req.onerror = () => resolve([]);
    });
  } catch {
    try {
      return JSON.parse(localStorage.getItem('smriti_offline_queue') || '[]');
    } catch {
      return [];
    }
  }
}

/**
 * Delete synced session from offline queue
 */
export async function removePendingSession(id: string): Promise<void> {
  try {
    const db = await openDB();
    const tx = db.transaction(STORE_SESSIONS, 'readwrite');
    tx.objectStore(STORE_SESSIONS).delete(id);
  } catch {
    try {
      const pending = JSON.parse(localStorage.getItem('smriti_offline_queue') || '[]');
      const filtered = pending.filter((s: any) => s.id !== id);
      localStorage.setItem('smriti_offline_queue', JSON.stringify(filtered));
    } catch {}
  }
  notifySyncQueueChanged();
}

/**
 * Synchronize all pending items to backend API
 */
export async function syncPendingData(): Promise<{ syncedCount: number; errors: number }> {
  if (!navigator.onLine) {
    return { syncedCount: 0, errors: 0 };
  }

  const pendingSessions = await getPendingSessions();
  if (pendingSessions.length === 0) {
    return { syncedCount: 0, errors: 0 };
  }

  console.log(`[OfflineSync] Starting sync of ${pendingSessions.length} pending records...`);
  let syncedCount = 0;
  let errors = 0;

  const BASE_URL = import.meta.env.VITE_API_URL || '/api';

  for (const session of pendingSessions) {
    try {
      const res = await fetch(`${BASE_URL}/games/session`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...session,
          syncedFromOffline: true,
        }),
        signal: AbortSignal.timeout(4000),
      });

      if (res.ok) {
        await removePendingSession(session.id);
        syncedCount++;
      } else {
        errors++;
      }
    } catch (err) {
      console.warn('[OfflineSync] Sync failed for record:', session.id, err);
      errors++;
    }
  }

  console.log(`[OfflineSync] Sync complete. Synced: ${syncedCount}, Failed: ${errors}`);
  return { syncedCount, errors };
}

// Custom event dispatcher for UI badges
function notifySyncQueueChanged() {
  window.dispatchEvent(new CustomEvent('smriti:sync-queue-updated'));
}
