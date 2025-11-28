import { useState } from "react";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  // Auto recruiter message
  const autoMessage = `Hello,
My name is Mamasairam Mukku.
I am a React Frontend Developer (Fresher).
Here is my portfolio and resume.
Email: mamasairamreactdev@gmail.com
Thank you for reviewing my profile!`;

  function copyAutoMessage() {
    navigator.clipboard.writeText(autoMessage).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  return (
    <div className="p-6 rounded-lg bg-white text-slate-800 dark:bg-slate-800 dark:text-slate-200 shadow">
      <h2 className="text-2xl font-semibold">Contact</h2>
      <p className="mt-2 text-sm">
        Need to contact me? Use the auto-message or email me directly.
      </p>

      <div className="mt-4 flex flex-col sm:flex-row flex-wrap gap-3">
        {/* AUTO MESSAGE BUTTON */}
        <button
          className="px-4 py-2 bg-indigo-500 text-white rounded-md"
          onClick={copyAutoMessage}
        >
          Copy Auto-Message
        </button>

        {/* EMAIL BUTTON */}
        <a
          href="mailto:mamasairamreactdev@gmail.com"
          className="px-4 py-2 border border-slate-400 rounded-md text-center"
        >
          Send Email
        </a>

        {/* DOWNLOAD RESUME */}
        <a
          href="/resume.pdf"
          className="px-4 py-2 bg-green-500 text-white rounded-md text-center"
          download
        >
          Download Resume
        </a>

        {/* LINKEDIN BUTTON */}
        <a
          href="https://www.linkedin.com/in/sairam-mukku-a72b25388"
          target="_blank"
          className="px-4 py-2 bg-blue-600 text-white rounded-md text-center"
        >
          LinkedIn
        </a>

        {/* GITHUB BUTTON */}
        <a
          href="https://github.com/mamasairamreactdev/SairamDigitalPortfolio"
          target="_blank"
          className="px-4 py-2 bg-gray-800 text-white rounded-md text-center"
        >
          GitHub
        </a>
      </div>

      {copied && (
        <div className="mt-3 text-sm text-green-500">
          Auto-message copied! ✅
        </div>
      )}
    </div>
  );
}
