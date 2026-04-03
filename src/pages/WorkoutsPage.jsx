import { useState } from 'react';
import WorkoutForm from '../components/WorkoutForm';
import WorkoutList from '../components/WorkoutList';

const WorkoutsPage = ({ workouts, onAddWorkout, onUpdateWorkout, onDeleteWorkout }) => {
  const [editingWorkout, setEditingWorkout] = useState(null);

  const handleSubmit = (payload) => {
    if (editingWorkout) {
      onUpdateWorkout(editingWorkout.id, payload);
      setEditingWorkout(null);
      return;
    }

    onAddWorkout(payload);
  };

  return (
    <div className="space-y-5">
      <section>
        <p className="text-sm font-medium text-brand-600">Workout Tracker</p>
        <h1 className="mt-1 text-3xl font-black text-slate-900 dark:text-white">আজকের session log করুন</h1>
        <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
          প্রতিদিনের exercise, sets, reps আর weight date অনুযায়ী save থাকবে। edit/delete-ও করা যাবে।
        </p>
      </section>

      <WorkoutForm onSubmit={handleSubmit} editingWorkout={editingWorkout} onCancel={() => setEditingWorkout(null)} />

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Workout History</h2>
          <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">
            {workouts.length} entries
          </span>
        </div>
        <WorkoutList workouts={workouts} onEdit={setEditingWorkout} onDelete={onDeleteWorkout} />
      </section>
    </div>
  );
};

export default WorkoutsPage;
