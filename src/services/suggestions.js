export const getWorkoutSuggestion = ({ goal, recentWorkouts = [] }) => {
  const todayWorkoutCount = recentWorkouts.length;

  if (goal === 'Fat Loss') {
    return todayWorkoutCount > 0
      ? 'আজকে cardio + mobility দিয়ে session finish করতে পারেন। পানি বেশি খাবেন।'
      : 'Fat loss goal এর জন্য 25-30 মিনিট brisk cardio + 3টা compound exercise যোগ করুন।';
  }

  if (goal === 'Muscle Gain') {
    return todayWorkoutCount > 0
      ? 'আজকে last set-এ 1-2 reps progressive overload চেষ্টা করতে পারেন।'
      : 'Muscle gain এর জন্য squat, bench press, row বা lat pull-down দিয়ে শুরু করুন।';
  }

  return todayWorkoutCount > 0
    ? 'Maintenance mode এ consistency সবচেয়ে গুরুত্বপূর্ণ—আজকের recovery, sleep, hydration track করুন।'
    : 'Maintenance goal হলে 20 মিনিট strength + 10 মিনিট light cardio combo ideal হতে পারে।';
};
