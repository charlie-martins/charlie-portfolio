import { motion } from "framer-motion";
import IconRow from "./IconRow";

export default function ComingSoon() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center max-w-lg"
      >
        <h1 className="text-5xl font-bold mb-4">Charlie Martins</h1>

        <p className="text-lg text-zinc-400 mb-6">
          Portfolio website coming soon.
        </p>

        <p className="text-sm text-zinc-500 mb-6">
          Senior Product Engineer — React · React Native · TypeScript · Node.js
        </p>

        {/* New icon row */}
        <IconRow />

        <div className="mt-8 text-xs text-zinc-600">
          Available for React and React Native projects
        </div>
      </motion.div>
    </div>
  );
}
