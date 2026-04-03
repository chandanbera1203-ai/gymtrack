import { useEffect, useState } from 'react';
import { getToday } from '../utils/date';

const initialForm = {
  date: getToday(),
  exerciseName: '',
  sets: '',
  reps: '',
  weight: '',
  notes: '',
};

const WorkoutForm = ({ onSubmit, editingWorkout, onCancel }) => {
  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingWorkout) {
      setForm({
        date: editingWorkout.date,
        exerciseName: editingWorkout.exerciseName,
        sets: String(editingWorkout.sets),
        reps: String(editingWorkout.reps),
        weight: String(editingWorkout.weight),
        notes: editingWorkout.notes || '',
      });
      return;
    }
    setForm(initialForm);
  }, [editingWorkout]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.exerciseName.trim()) return;

    onSubmit({
      ...form,
      sets: Number(form.sets),
      reps: Number(form.reps),
      weight: Number(form.weight),
    });

    if (!editingWorkout) {
      setForm(initialForm);
    }
  };

  const inputClass =
    'w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-brand-500 focus:bg-white dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:bg-slate-900';

  return (
    <form onSubmit={handleSubmit} className="animate-fade-in rounded-3xl bg-white p-4 shadow-soft dark:bg-slate-900">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
            {editingWorkout ? 'Update Workout' : 'Add Workout'}
          </h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">এক্সারসাইজ, sets, reps আর weight একসাথে save করুন।</p>
        </div>
        {editingWorkout ? (
          <button type="button" onClick={onCancel} className="text-sm font-medium text-rose-500">
            Cancel
          </button>
        ) : null}
      </div>

      <div className="grid gap-3 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          Date
          <input type="date" name="date" value={form.date} onChange={handleChange} className={inputClass} required />
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300 md:col-span-2">
          Exercise Name
          <input
            type="text"
            name="exerciseName"
            value={form.exerciseName}
            onChange={handleChange}
            placeholder="Bench Press / Squat / Treadmill"
            className={inputClass}
            required
          />
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          Sets
          <input type="number" name="sets" min="1" value={form.sets} onChange={handleChange} className={inputClass} required />
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          Reps
          <input type="number" name="reps" min="1" value={form.reps} onChange={handleChange} className={inputClass} required />
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          Weight (kg)
          <input type="number" name="weight" min="0" step="0.5" value={form.weight} onChange={handleChange} className={inputClass} required />
        </label>

        <label className="space-y-2 text-sm font-medium text-slate-700 dark:text-slate-300">
          Notes
          <input type="text" name="notes" value={form.notes} onChange={handleChange} placeholder="How did it feel today?" className={inputClass} />
        </label>
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 dark:bg-brand-500 dark:hover:bg-brand-400"
      >
        {editingWorkout ? 'Save Changes' : 'Save Workout'}
      </button>
    </form>
  );
};

export default WorkoutForm;
