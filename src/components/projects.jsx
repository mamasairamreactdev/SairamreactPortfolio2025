const projects = [
  {
    title: "E-Commerce Website",
    desc: "Fully responsive e-commerce website using React, Vite, Tailwind.",
    link: "#"
  },
  {
    title: "Portfolio Website",
    desc: "Personal portfolio built with React, Vite & Tailwind.",
    link: "#"
  }
];

export default function Projects() {
  return (
    <div className="p-6 rounded-lg bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-200 shadow">
      <h2 className="text-2xl font-semibold">Projects</h2>

      <div className="mt-4 grid sm:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.title} className="border border-slate-200 dark:border-slate-700 p-4 rounded-md">
            <h3 className="text-lg font-medium">{p.title}</h3>
            <p className="text-sm mt-1">{p.desc}</p>
            <a className="text-indigo-500 mt-2 inline-block text-sm" href={p.link}>View</a>
          </div>
        ))}
      </div>
    </div>
  );
}
