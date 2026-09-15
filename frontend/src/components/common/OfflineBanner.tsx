import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff, RefreshCw } from 'lucide-react';
import { getPendingSessions, syncPendingData } from '../../services/offlineSync';
import { useLanguage } from '../../contexts/LanguageContext';

export const OfflineBanner: React.FC = () => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [pendingCount, setPendingCount] = useState<number>(0);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const { t } = useLanguage();

  const checkPending = async () => {
    const pending = await getPendingSessions();
    setPendingCount(pending.length);
  };

  useEffect(() => {
    checkPending();

    const handleOnline = async () => {
      setIsOnline(true);
      await triggerSync();
    };

    const handleOffline = () => {
      setIsOnline(false);
      checkPending();
    };

    const handleQueueChange = () => {
      checkPending();
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    window.addEventListener('smriti:sync-queue-updated', handleQueueChange);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
      window.removeEventListener('smriti:sync-queue-updated', handleQueueChange);
    };
  }, []);

  const triggerSync = async () => {
    if (isSyncing || !navigator.onLine) return;
    setIsSyncing(true);
    await syncPendingData();
    await checkPending();
    setIsSyncing(false);
  };

  if (isOnline && pendingCount === 0) {
    return null; // Silent when fully online and synced
  }

  return (
    <aside
      aria-label="Network status and synchronization banner"
      className={`w-full py-2.5 px-4 transition-colors ${
        !isOnline ? 'bg-amber-600 text-white' : 'bg-sky-800 text-sky-50'
      } shadow-xs`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between text-sm md:text-base font-medium">
        <div className="flex items-center space-x-2.5">
          {!isOnline ? (
            <>
              <WifiOff className="w-5 h-5 text-amber-200 animate-pulse" />
              <span>🟠 {t('offline_notice', 'Offline — Your progress will sync automatically')}</span>
            </>
          ) : (
            <>
              <Wifi className="w-5 h-5 text-emerald-300" />
              <span>🟢 {t('online_notice', 'Online & Synchronized')}</span>
            </>
          )}

          {pendingCount > 0 && (
            <span className="bg-black/20 px-2 py-0.5 rounded-full text-xs font-bold">
              {pendingCount} offline {pendingCount === 1 ? 'record' : 'records'} queued
            </span>
          )}
        </div>

        {isOnline && pendingCount > 0 && (
          <button
            onClick={triggerSync}
            disabled={isSyncing}
            className="inline-flex items-center space-x-1 bg-white text-sky-900 px-3 py-1 rounded-lg text-xs md:text-sm font-semibold hover:bg-sky-50 transition-colors"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        )}
      </div>
    </aside>
  );
};
