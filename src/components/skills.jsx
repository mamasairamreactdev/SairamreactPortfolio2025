const skills = [
  { name: 'HTML', level: 95 },
  { name: 'CSS', level: 90 },
  { name: 'JavaScript', level: 85 },
  { name: 'React', level: 80 },
  { name: 'Tailwind CSS', level: 85 },
];

export default function Skills() {
  return (
    <div className="p-6 rounded-lg bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-200 shadow">
      <h2 className="text-2xl font-semibold">Skills</h2>
      <div className="mt-4 space-y-4">
        {skills.map((s) => (
          <div key={s.name}>
            <div className="flex justify-between text-sm">
              <span>{s.name}</span>
              <span>{s.level}%</span>
            </div>
            <div className="w-full h-2 bg-slate-300 dark:bg-slate-700 rounded-full">
              <div
                className="h-2 bg-indigo-500 dark:bg-indigo-400 rounded-full"
                style={{ width: `${s.level}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
