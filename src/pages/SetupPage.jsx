import { useMemo, useState } from 'react';
import { getToday } from '../utils/date';

const goalOptions = ['Fat Loss', 'Muscle Gain', 'Maintenance'];

const SetupPage = ({ initialProfile, onSave, isEditing = false, onCancel }) => {
  const [form, setForm] = useState({
    name: initialProfile?.name || '',
    age: initialProfile?.age || '',
    height: initialProfile?.height || '',
    weight: initialProfile?.weight || '',
    goal: initialProfile?.goal || 'Fat Loss',
  });

  const buttonLabel = useMemo(() => (isEditing ? 'Update Profile' : 'Start Tracking'), [isEditing]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const payload = {
      ...form,
      age: Number(form.age),
      height: Number(form.height),
      weight: Number(form.weight),
      updatedAt: new Date().toISOString(),
      createdAt: initialProfile?.createdAt || new Date().toISOString(),
    };

    onSave(payload, {
      date: getToday(),
      weight: Number(form.weight),
      chest: '',
      waist: '',
      hips: '',
    });
  };

  const inputClass =
    'w-full rounded-2xl border border-white/20 bg-white/90 px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-brand-500';

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 py-10">
      <div className="grid w-full max-w-5xl gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-[32px] bg-gradient-to-br from-brand-700 via-brand-600 to-emerald-400 p-7 text-white shadow-soft">
          <p className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white/90 inline-block">
            Offline First PWA
          </p>
          <h1 className="mt-5 text-4xl font-black leading-tight sm:text-5xl">GymTrack</h1>
          <p className="mt-4 max-w-lg text-base text-white/85 sm:text-lg">
            Browser-এর ভেতরেই আপনার personal fitness tracker। কোন login লাগবে না, data শুধু আপনার device-এই থাকবে, আর internet না থাকলেও app ব্যবহার করা যাবে।
          </p>

          <div className="mt-8 grid gap-3 sm:grid-cols-3">
            {[
              ['No account', 'কোন authentication নেই'],
              ['Offline ready', 'Service worker cache enabled'],
              ['Private data', 'সব data local storage-এ'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-2xl bg-white/15 p-4 backdrop-blur-sm">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm text-white/80">{text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-[32px] bg-white p-6 shadow-soft dark:bg-slate-900">
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-brand-600">First Launch Setup</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">আপনার profile দিয়ে শুরু করুন</h2>
              <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
                নিচের তথ্যগুলো save থাকলে dashboard, progress chart আর workout suggestion অনেক বেশি useful হবে।
              </p>
            </div>
            {isEditing && onCancel ? (
              <button type="button" onClick={onCancel} className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600 transition hover:border-brand-400 hover:text-brand-600">
                Cancel
              </button>
            ) : null}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <label className="block space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Name
              <input type="text" name="name" value={form.name} onChange={handleChange} className={inputClass} placeholder="Your name" required />
            </label>

            <div className="grid gap-4 sm:grid-cols-3">
              <label className="block space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Age
                <input type="number" min="10" name="age" value={form.age} onChange={handleChange} className={inputClass} required />
              </label>
              <label className="block space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Height (cm)
                <input type="number" min="100" name="height" value={form.height} onChange={handleChange} className={inputClass} required />
              </label>
              <label className="block space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                Weight (kg)
                <input type="number" min="20" step="0.1" name="weight" value={form.weight} onChange={handleChange} className={inputClass} required />
              </label>
            </div>

            <label className="block space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
              Fitness Goal
              <select name="goal" value={form.goal} onChange={handleChange} className={inputClass}>
                {goalOptions.map((goal) => (
                  <option key={goal} value={goal}>
                    {goal}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="submit"
              className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600"
            >
              {buttonLabel}
            </button>
          </form>
        </section>
      </div>
    </div>
  );
};

export default SetupPage;
