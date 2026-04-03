const ProfileSummary = ({ profile, onEdit }) => {
  if (!profile) return null;

  const items = [
    { label: 'Age', value: `${profile.age} yrs` },
    { label: 'Height', value: `${profile.height} cm` },
    { label: 'Weight', value: `${profile.weight} kg` },
    { label: 'Goal', value: profile.goal },
  ];

  return (
    <section className="rounded-3xl bg-gradient-to-br from-brand-600 via-brand-500 to-emerald-400 p-5 text-white shadow-soft">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm text-white/80">GymTrack Member</p>
          <h2 className="mt-1 text-2xl font-bold">{profile.name}</h2>
          <p className="mt-2 max-w-xs text-sm text-white/85">
            আপনার fitness journey একদম simple ভাবে track করার জন্য এই profile locally device-এ save করা আছে।
          </p>
        </div>
        <button
          type="button"
          onClick={onEdit}
          className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/30"
        >
          Edit
        </button>
      </div>
      <div className="mt-5 grid grid-cols-2 gap-3">
        {items.map((item) => (
          <div key={item.label} className="rounded-2xl bg-white/15 p-3">
            <p className="text-xs uppercase tracking-wide text-white/70">{item.label}</p>
            <p className="mt-1 text-lg font-semibold">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProfileSummary;
