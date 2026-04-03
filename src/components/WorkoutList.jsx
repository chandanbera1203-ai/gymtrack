import { formatDate, groupWorkoutsByDate } from '../utils/date';

const WorkoutList = ({ workouts, onEdit, onDelete }) => {
  const grouped = groupWorkoutsByDate(workouts);
  const days = Object.keys(grouped).sort((a, b) => new Date(b) - new Date(a));

  if (days.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-300 p-6 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        এখনো কোন workout save করা হয়নি। আজকের session add করে শুরু করুন।
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {days.map((day) => (
        <section key={day} className="rounded-3xl bg-white p-4 shadow-soft dark:bg-slate-900">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-slate-400">Workout Day</p>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{formatDate(day)}</h3>
            </div>
            <div className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 dark:bg-brand-900/50 dark:text-brand-200">
              {grouped[day].length} exercise{grouped[day].length > 1 ? 's' : ''}
            </div>
          </div>

          <div className="space-y-3">
            {grouped[day].map((item) => (
              <div key={item.id} className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h4 className="font-semibold text-slate-900 dark:text-white">{item.exerciseName}</h4>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      {item.sets} sets × {item.reps} reps × {item.weight} kg
                    </p>
                    {item.notes ? <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{item.notes}</p> : null}
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onEdit(item)}
                      className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-200"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(item.id)}
                      className="rounded-full bg-rose-50 px-3 py-1.5 text-xs font-medium text-rose-600 dark:bg-rose-950/50 dark:text-rose-300"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
};

export default WorkoutList;
