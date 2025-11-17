import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45 }}
      className="fixed top-0 left-0 w-full z-50
                 bg-black/20 backdrop-blur-sm
                 border-b border-zinc-900"
    >
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand */}
        <div className="text-cream font-semibold tracking-wide text-lg">
          Charlie Martins
        </div>

        {/* Nav */}
        {/* <nav className="hidden sm:flex gap-6 text-sm">
          <a
            href="#projects"
            className="text-zinc-400 hover:text-cream transition-colors"
          >
            Projects
          </a>
          <a
            href="#experience"
            className="text-zinc-400 hover:text-cream transition-colors"
          >
            Experience
          </a>
          <a
            href="#contact"
            className="text-zinc-400 hover:text-cream transition-colors"
          >
            Contact
          </a>
        </nav> */}
      </div>
    </motion.header>
  );
}
