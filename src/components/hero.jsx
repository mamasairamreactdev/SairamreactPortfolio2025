import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="flex flex-col-reverse lg:flex-row items-center gap-8"
    >
      <div className="flex-1">
        <h1 className="text-4xl sm:text-5xl font-extrabold leading-tight">
          Hi, I'm <span className="text-indigo-400">Mamasairam Mukku</span>
        </h1>
        <p className="mt-4 text-slate-300">Fresher — React frontend developer. I build responsive, accessible and production-ready web interfaces using React and Tailwind.</p>

        <div className="mt-6 flex gap-3">
          <a href="#projects" className="inline-block px-4 py-2 rounded-md bg-indigo-500 hover:bg-indigo-600 text-white">See projects</a>
          <a href="#contact" className="inline-block px-4 py-2 rounded-md border border-slate-700 hover:border-slate-500 text-slate-200">Contact me</a>
        </div>
      </div>

      <div className="w-40 h-40 sm:w-52 sm:h-52 rounded-full bg-gradient-to-br from-indigo-600 to-pink-500 flex items-center justify-center">
        <div className="text-xl font-bold text-white">SR</div>
      </div>
    </motion.div>
  )
}
