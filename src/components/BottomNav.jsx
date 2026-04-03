import { NavLink } from 'react-router-dom';

const navItems = [
  {
    label: 'Dashboard',
    path: '/',
    icon: '🏠',
  },
  {
    label: 'Workouts',
    path: '/workouts',
    icon: '🏋️',
  },
  {
    label: 'Progress',
    path: '/progress',
    icon: '📈',
  },
  {
    label: 'Settings',
    path: '/settings',
    icon: '⚙️',
  },
];

const BottomNav = () => {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/90 px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-lg dark:border-slate-800 dark:bg-slate-900/90">
      <div className="mx-auto flex max-w-3xl items-center justify-between rounded-2xl bg-slate-50 px-2 py-2 dark:bg-slate-800/90">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex min-w-[72px] flex-1 flex-col items-center rounded-xl px-2 py-2 text-xs font-medium transition ${
                isActive
                  ? 'bg-brand-500 text-white shadow-soft'
                  : 'text-slate-500 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700'
              }`
            }
          >
            <span className="text-lg">{item.icon}</span>
            <span className="mt-1">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
