export default function About() {
  return (
    <div className="p-6 rounded-lg bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-200 shadow">
      <h2 className="text-2xl font-semibold">About me</h2>
      <p className="mt-3">
        I am a software engineer (Fresher) with hands-on learning in React, JavaScript 
        and frontend technologies. I focus on creating good user experiences and solid code.
      </p>

      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
        <div>
          <div className="text-slate-500 dark:text-slate-400">Role</div>
          <div className="font-medium">React Frontend Developer (Fresher)</div>
        </div>
        <div>
          <div className="text-slate-500 dark:text-slate-400">Location</div>
          <div className="font-medium">India</div>
        </div>
      </div>
    </div>
  )
}
