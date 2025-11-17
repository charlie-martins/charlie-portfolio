import { motion } from "framer-motion";
import {
  GithubLogoIcon,
  LinkedinLogoIcon,
  AtIcon,
  FileTextIcon,
} from "@phosphor-icons/react";

const icons = [
  {
    name: "GitHub",
    icon: GithubLogoIcon,
    href: "https://github.com/charlie-martins",
  },
  {
    name: "LinkedIn",
    icon: LinkedinLogoIcon,
    href: "https://www.linkedin.com/in/charlie-martins/",
  },
  {
    name: "Email",
    icon: AtIcon,
    href: "mailto:heyitscharliem@gmail.com",
  },
  {
    name: "CV",
    icon: FileTextIcon,
    href: "./Charlie_Martins_CV.pdf"

  },
];

export default function IconRow() {
  return (
    <div className="flex justify-center gap-6 mt-10">
      {icons.map(({ name, icon: Icon, href }) => (
        <motion.a
          key={name}
          href={href}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.2 }}
          className="relative group"
        >
          {/* The icon */}
          <Icon
            size={40}
            weight="fill"
            color="#f4fff8"
            className="transition-all duration-300 group-hover:drop-shadow-[0_0_12px_rgba(244,255,248,0.8)]"
          />

          {/* Tooltip */}
          <span
            className="
              absolute left-1/2 -translate-x-1/2 top-12
              opacity-0 group-hover:opacity-100
              transition-opacity
              text-xs text-cream
              bg-black/80 px-2 py-1 rounded
              pointer-events-none
              whitespace-nowrap
            "
          >
            {name}
          </span>
        </motion.a>
      ))}
    </div>
  );
}
