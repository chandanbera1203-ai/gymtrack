export const formatDate = (value) => {
  if (!value) return 'N/A';
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
};

export const getToday = () => new Date().toISOString().slice(0, 10);

export const groupWorkoutsByDate = (workouts = []) =>
  workouts.reduce((acc, workout) => {
    const key = workout.date;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(workout);
    return acc;
  }, {});

export const getLastWorkout = (workouts = []) => workouts[0] || null;
