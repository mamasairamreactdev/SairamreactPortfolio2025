export default function ThemeToggle({ theme, setTheme }){
  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    setTheme(next)
    // we let App.jsx effect add/remove the 'dark' class on <html>
  }

  return (
    <button
      onClick={toggle}
      className="px-2 py-1 rounded-md border border-slate-700 text-sm bg-slate-800 dark:bg-slate-200/10"
    >
      {theme === 'dark' ? 'Light' : 'Dark'}
    </button>
  )
}
