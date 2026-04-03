import { Suspense, lazy, useEffect, useMemo, useState } from 'react';
import { HashRouter, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom';
import BottomNav from './components/BottomNav';
import InstallPrompt from './components/InstallPrompt';
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const ProgressPage = lazy(() => import('./pages/ProgressPage'));
const SettingsPage = lazy(() => import('./pages/SettingsPage'));
const SetupPage = lazy(() => import('./pages/SetupPage'));
const WorkoutsPage = lazy(() => import('./pages/WorkoutsPage'));
import { useInstallPrompt } from './hooks/useInstallPrompt';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  appendProgressEntry,
  appendWorkout,
  deleteData,
  exportAppData,
  importAppData,
  removeWorkoutById,
  saveData,
  updateWorkoutById,
} from './utils/storage';

const AppShell = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { appData, setData, refresh } = useLocalStorage();
  const { profile, workouts, progress, settings } = appData;
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const { isInstallable, triggerInstall } = useInstallPrompt();

  useEffect(() => {
    document.documentElement.classList.toggle('dark', settings.theme === 'dark');
  }, [settings.theme]);

  useEffect(() => {
    if (!statusMessage) return undefined;
    const timeout = window.setTimeout(() => setStatusMessage(''), 2600);
    return () => window.clearTimeout(timeout);
  }, [statusMessage]);

  const showToast = (message) => setStatusMessage(message);

  const saveProfile = (profilePayload, progressPayload) => {
    const nextData = {
      ...appData,
      profile: profilePayload,
      progress: progressPayload
        ? [
            ...appData.progress.filter((item) => item.date !== progressPayload.date),
            progressPayload,
          ].sort((a, b) => new Date(a.date) - new Date(b.date))
        : appData.progress,
    };

    setData(nextData);
    setIsEditingProfile(false);
    showToast('Profile saved locally on this device.');
    navigate('/');
  };

  const handleAddWorkout = (payload) => {
    appendWorkout({
      id: crypto.randomUUID(),
      ...payload,
      createdAt: new Date().toISOString(),
    });
    refresh();
    showToast('Workout saved successfully.');
  };

  const handleUpdateWorkout = (id, payload) => {
    updateWorkoutById(id, {
      ...payload,
      updatedAt: new Date().toISOString(),
    });
    refresh();
    showToast('Workout updated.');
  };

  const handleDeleteWorkout = (id) => {
    const confirmed = window.confirm('এই workout entry delete করতে চান?');
    if (!confirmed) return;
    removeWorkoutById(id);
    refresh();
    showToast('Workout deleted.');
  };

  const handleSaveProgress = (payload) => {
    appendProgressEntry(payload);
    refresh();
    showToast('Progress entry saved.');
  };

  const handleToggleTheme = () => {
    setData({
      ...appData,
      settings: {
        ...settings,
        theme: settings.theme === 'dark' ? 'light' : 'dark',
      },
    });
  };

  const handleResetData = () => {
    const confirmed = window.confirm('সব data permanently reset করতে চান? এই action undo করা যাবে না।');
    if (!confirmed) return;
    deleteData();
    refresh();
    setIsEditingProfile(false);
    showToast('All local data reset successfully.');
    navigate('/');
  };

  const handleExportData = () => {
    const fileContent = exportAppData();
    const blob = new Blob([fileContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `gymtrack-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);

    const updated = saveData({
      ...appData,
      settings: {
        ...settings,
        lastBackupAt: new Date().toISOString(),
      },
    });
    setData(updated);
    showToast('Backup exported as JSON.');
  };

  const handleImportData = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      await importAppData(file);
      refresh();
      showToast('Backup imported successfully.');
      navigate('/');
    } catch (error) {
      showToast(error.message || 'Import failed.');
    } finally {
      event.target.value = '';
    }
  };

  const shouldShowSetup = !profile || isEditingProfile;
  const pageTitle = useMemo(() => {
    if (location.pathname === '/workouts') return 'Workout Tracker';
    if (location.pathname === '/progress') return 'Progress Tracker';
    if (location.pathname === '/settings') return 'Settings';
    return 'Dashboard';
  }, [location.pathname]);

  if (shouldShowSetup) {
    return (
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Loading GymTrack…</div>}>
        <SetupPage
          initialProfile={profile}
          onSave={saveProfile}
          isEditing={Boolean(profile)}
          onCancel={profile ? () => setIsEditingProfile(false) : undefined}
        />
      </Suspense>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition dark:bg-slate-950 dark:text-white">
      <div className="mx-auto max-w-3xl px-4 pb-28 pt-6 sm:px-6">
        <header className="mb-6 flex items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">GymTrack</p>
            <h1 className="text-2xl font-black">{pageTitle}</h1>
          </div>
          <button
            type="button"
            onClick={() => setIsEditingProfile(true)}
            className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-700 shadow-soft transition hover:text-brand-700 dark:bg-slate-900 dark:text-slate-200"
          >
            Edit Profile
          </button>
        </header>

        <div className="space-y-5">
          <InstallPrompt visible={isInstallable} onInstall={triggerInstall} />

          <Suspense fallback={<div className="rounded-3xl bg-white p-6 text-sm text-slate-500 shadow-soft dark:bg-slate-900 dark:text-slate-300">Loading page…</div>}>
            <Routes>
              <Route path="/" element={<DashboardPage appData={appData} onEditProfile={() => setIsEditingProfile(true)} />} />
              <Route
                path="/workouts"
                element={
                  <WorkoutsPage
                    workouts={workouts}
                    onAddWorkout={handleAddWorkout}
                    onUpdateWorkout={handleUpdateWorkout}
                    onDeleteWorkout={handleDeleteWorkout}
                  />
                }
              />
              <Route path="/progress" element={<ProgressPage progress={progress} profile={profile} onSaveProgress={handleSaveProgress} />} />
              <Route
                path="/settings"
                element={
                  <SettingsPage
                    theme={settings.theme}
                    onToggleTheme={handleToggleTheme}
                    onResetData={handleResetData}
                    onExportData={handleExportData}
                    onImportData={handleImportData}
                  />
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </div>
      </div>

      {statusMessage ? (
        <div className="fixed left-1/2 top-4 z-50 w-[calc(100%-2rem)] max-w-sm -translate-x-1/2 rounded-2xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-soft dark:bg-brand-600">
          {statusMessage}
        </div>
      ) : null}

      <BottomNav />
    </div>
  );
};

const App = () => {
  return (
    <HashRouter>
      <AppShell />
    </HashRouter>
  );
};

export default App;
