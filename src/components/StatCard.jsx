const StatCard = ({ title, value, helper, accent = 'from-brand-500 to-emerald-400' }) => {
  return (
    <div className="rounded-3xl bg-white p-4 shadow-soft dark:bg-slate-900">
      <div className={`mb-4 h-2 w-16 rounded-full bg-gradient-to-r ${accent}`} />
      <p className="text-sm text-slate-500 dark:text-slate-400">{title}</p>
      <h3 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{value}</h3>
      {helper ? <p className="mt-2 text-xs text-slate-400 dark:text-slate-500">{helper}</p> : null}
    </div>
  );
};

export default StatCard;
