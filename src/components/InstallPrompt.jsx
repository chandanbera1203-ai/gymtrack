const InstallPrompt = ({ visible, onInstall }) => {
  if (!visible) return null;

  return (
    <div className="rounded-3xl border border-brand-200 bg-brand-50 p-4 shadow-soft dark:border-brand-900 dark:bg-brand-950/40">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold text-brand-700 dark:text-brand-300">Install GymTrack</p>
          <p className="mt-1 text-sm text-brand-700/80 dark:text-brand-200/80">
            Home Screen-এ add করলে app-এর মতো fullscreen experience পাবেন এবং offline use আরও smooth হবে।
          </p>
        </div>
        <button
          type="button"
          onClick={onInstall}
          className="rounded-2xl bg-brand-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Add to Home Screen
        </button>
      </div>
    </div>
  );
};

export default InstallPrompt;
