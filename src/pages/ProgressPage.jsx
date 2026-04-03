import { useMemo, useState } from 'react';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from 'recharts';
import { getToday } from '../utils/date';

const initialForm = {
  date: getToday(),
  weight: '',
  chest: '',
  waist: '',
  hips: '',
};

const ProgressPage = ({ progress, profile, onSaveProgress }) => {
  const [form, setForm] = useState({
    ...initialForm,
    weight: profile?.weight || '',
  });

  const chartData = useMemo(
    () =>
      progress.map((entry) => ({
        ...entry,
        shortDate: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      })),
    [progress]
  );

  const latestEntry = progress[progress.length - 1];
  const firstEntry = progress[0];
  const weightDelta = latestEntry && firstEntry ? (latestEntry.weight - firstEntry.weight).toFixed(1) : '0.0';

  const measurementRadar = latestEntry
    ? [
        { label: 'Chest', value: Number(latestEntry.chest || 0) },
        { label: 'Waist', value: Number(latestEntry.waist || 0) },
        { label: 'Hips', value: Number(latestEntry.hips || 0) },
      ]
    : [];

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    onSaveProgress({
      date: form.date,
      weight: Number(form.weight),
      chest: form.chest ? Number(form.chest) : '',
      waist: form.waist ? Number(form.waist) : '',
      hips: form.hips ? Number(form.hips) : '',
    });

    setForm((current) => ({ ...initialForm, weight: current.weight }));
  };

  const inputClass =
    'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900';

  return (
    <div className="space-y-5">
      <section>
        <p className="text-sm font-medium text-brand-600">Progress Tracker</p>
        <h1 className="mt-1 text-3xl font-black text-slate-900 dark:text-white">Weight & measurements trend</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          Weight over time chart, optional body measurements, আর overall improvement trend এখানে দেখাবে।
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Add Progress Entry</h2>
          <div className="mt-4 grid gap-3">
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Date
              <input type="date" name="date" value={form.date} onChange={handleChange} className={inputClass} required />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Weight (kg)
              <input type="number" step="0.1" min="20" name="weight" value={form.weight} onChange={handleChange} className={inputClass} required />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Chest (optional)
              <input type="number" step="0.1" min="0" name="chest" value={form.chest} onChange={handleChange} className={inputClass} />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Waist (optional)
              <input type="number" step="0.1" min="0" name="waist" value={form.waist} onChange={handleChange} className={inputClass} />
            </label>
            <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Hips (optional)
              <input type="number" step="0.1" min="0" name="hips" value={form.hips} onChange={handleChange} className={inputClass} />
            </label>
          </div>

          <button type="submit" className="mt-4 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-brand-500 dark:hover:bg-brand-400">
            Save Progress
          </button>
        </form>

        <div className="grid gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Current Weight</p>
              <h3 className="mt-2 text-3xl font-black text-slate-900 dark:text-white">{latestEntry?.weight || profile?.weight || '--'} kg</h3>
            </div>
            <div className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
              <p className="text-sm text-slate-500 dark:text-slate-400">Overall Change</p>
              <h3 className={`mt-2 text-3xl font-black ${Number(weightDelta) <= 0 ? 'text-emerald-500' : 'text-orange-500'}`}>{weightDelta} kg</h3>
            </div>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Weight Chart</h2>
            <div className="mt-4 h-72">
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                    <XAxis dataKey="shortDate" tickLine={false} axisLine={false} />
                    <YAxis tickLine={false} axisLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                    <Tooltip />
                    <Line type="monotone" dataKey="weight" stroke="#1fa45f" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-300 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
                  Progress entry add করলে chart এখানে দেখা যাবে।
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <section className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Body Measurements Snapshot</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">Optional measurements add করলে shape trend বুঝতে সহজ হবে।</p>
          </div>
        </div>

        <div className="mt-4 h-72">
          {measurementRadar.some((item) => item.value > 0) ? (
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={measurementRadar}>
                <PolarGrid />
                <PolarAngleAxis dataKey="label" />
                <PolarRadiusAxis />
                <Radar dataKey="value" stroke="#2563eb" fill="#2563eb" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-slate-300 text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
              Chest, waist, hips দিলে comparative body measurement chart এখানে আসবে।
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default ProgressPage;
