import { Link } from 'react-router-dom';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import ProfileSummary from '../components/ProfileSummary';
import StatCard from '../components/StatCard';
import { formatDate, getLastWorkout } from '../utils/date';
import { getWorkoutSuggestion } from '../services/suggestions';

const DashboardPage = ({ appData, onEditProfile }) => {
  const { profile, workouts, progress } = appData;
  const lastWorkout = getLastWorkout(workouts);
  const latestProgress = progress[progress.length - 1];
  const progressPreview = progress.slice(-7).map((entry) => ({
    ...entry,
    shortDate: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
  }));

  const volumeThisWeek = workouts
    .slice(0, 10)
    .reduce((sum, item) => sum + Number(item.sets || 0) * Number(item.reps || 0) * Number(item.weight || 0), 0);

  return (
    <div className="space-y-5">
      <section className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
        <p className="text-sm text-brand-600">Welcome back 👋</p>
        <h1 className="mt-1 text-3xl font-black text-slate-900 dark:text-white">{profile?.name}, let's keep moving.</h1>
        <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
          আজকের quick summary, recent progress আর next best action একসাথে দেখুন।
        </p>
      </section>

      <ProfileSummary profile={profile} onEdit={onEditProfile} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Current Weight" value={`${profile?.weight || latestProgress?.weight || '--'} kg`} helper="Latest saved body weight" />
        <StatCard
          title="Last Workout"
          value={lastWorkout ? lastWorkout.exerciseName : 'No workout yet'}
          helper={lastWorkout ? `${formatDate(lastWorkout.date)} · ${lastWorkout.sets} x ${lastWorkout.reps}` : 'Start by logging your first session'}
          accent="from-sky-500 to-cyan-400"
        />
        <StatCard title="Training Volume" value={`${Math.round(volumeThisWeek || 0)} kg`} helper="Recent total lifted volume" accent="from-fuchsia-500 to-pink-400" />
      </div>

      <section className="rounded-3xl bg-white p-5 shadow-soft dark:bg-slate-900">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Quick Progress Chart</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">শেষ 7টি weight entry থেকে trend দেখুন</p>
          </div>
          <Link to="/progress" className="text-sm font-semibold text-brand-600">
            View full progress
          </Link>
        </div>

        {progressPreview.length > 0 ? (
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progressPreview}>
                <defs>
                  <linearGradient id="weightFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1fa45f" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#1fa45f" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#cbd5e1" />
                <XAxis dataKey="shortDate" tickLine={false} axisLine={false} />
                <YAxis tickLine={false} axisLine={false} domain={['dataMin - 2', 'dataMax + 2']} />
                <Tooltip />
                <Area type="monotone" dataKey="weight" stroke="#1fa45f" strokeWidth={3} fill="url(#weightFill)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
            Progress chart দেখতে weight entry add করুন।
          </div>
        )}
      </section>

      <section className="rounded-3xl bg-slate-900 p-5 text-white shadow-soft dark:bg-slate-800">
        <p className="text-sm text-brand-300">Smart Suggestion</p>
        <h2 className="mt-2 text-xl font-semibold">আজকের focus</h2>
        <p className="mt-3 text-sm leading-6 text-slate-200">
          {getWorkoutSuggestion({ goal: profile?.goal, recentWorkouts: workouts.slice(0, 3) })}
        </p>
      </section>
    </div>
  );
};

export default DashboardPage;
