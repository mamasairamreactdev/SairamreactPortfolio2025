export default function Footer() {
  return (
    <footer className="border-t border-slate-300 dark:border-slate-700 py-6 mt-12">
      <div className="max-w-4xl mx-auto px-4 text-center text-sm text-slate-600 dark:text-slate-400">

        <div>
          © {new Date().getFullYear()} Mamasairam Mukku
        </div>

        <div className="flex justify-center gap-4 mt-2">
          <a
            href="https://github.com/mamasairamreactdev"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/sairam-mukku-a72b25388"
            target="_blank"
            rel="noreferrer"
            className="text-indigo-600 dark:text-indigo-400 hover:underline"
          >
            LinkedIn
          </a>
        </div>

      </div>
    </footer>
  );
}
