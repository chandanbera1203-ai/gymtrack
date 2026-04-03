import ThemeToggle from '../components/ThemeToggle';

const SettingsPage = ({ theme, onToggleTheme, onResetData, onExportData, onImportData }) => {
  return (
    <div className="space-y-5">
      <section>
        <p className="text-sm font-medium text-brand-600">Settings</p>
        <h1 className="mt-1 text-3xl font-black text-slate-900 dark:text-white">Data control & personalization</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Dark mode, backup, import/export আর full reset সব এখান থেকে manage করা যাবে।
        </p>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Appearance</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Low-light gym sessions এর জন্য dark mode toggle।</p>
          </div>
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
        <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Backup & Restore</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={onExportData}
            className="rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-brand-500 dark:hover:bg-brand-400"
          >
            Export JSON Backup
          </button>

          <label className="flex cursor-pointer items-center justify-center rounded-2xl border border-dashed border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-brand-400 hover:text-brand-700 dark:border-slate-700 dark:text-slate-200">
            Import JSON Backup
            <input type="file" accept="application/json" className="hidden" onChange={onImportData} />
          </label>
        </div>
      </section>

      <section className="rounded-3xl border border-rose-200 bg-rose-50 p-5 shadow-soft dark:border-rose-900/70 dark:bg-rose-950/30">
        <h2 className="text-lg font-semibold text-rose-700 dark:text-rose-300">Danger Zone</h2>
        <p className="mt-2 text-sm text-rose-600/90 dark:text-rose-300/90">
          Reset করলে profile, workouts, progress—সব local data permanent ভাবে মুছে যাবে।
        </p>
        <button
          type="button"
          onClick={onResetData}
          className="mt-4 rounded-2xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-rose-700"
        >
          Reset All Data
        </button>
      </section>
    </div>
  );
};

export default SettingsPage;
