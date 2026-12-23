import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, Home, LayoutGrid, User } from 'lucide-react';

interface MobileDockProps {
  currentPath?: string;
  onOpenBrief: () => void;
}

const DOCK_LINKS = [
  { label: 'Home', href: '/', Icon: Home, sections: [] },
  { label: 'Work', href: '/work/', Icon: LayoutGrid, sections: ['/work', '/services'] },
  { label: 'Studio', href: '/studio/', Icon: User, sections: ['/studio', '/contact'] },
  { label: 'Journal', href: '/journal/', Icon: BookOpen, sections: ['/journal'] },
];

export const MobileDock: React.FC<MobileDockProps> = React.memo(({ currentPath = '/', onOpenBrief }) => (
  <motion.nav
    initial={{ y: 80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.45, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
    aria-label="Mobile Bottom Dock Navigation"
    className="fixed bottom-3 left-3 right-3 z-40 md:hidden flex items-center justify-between gap-1 px-2 py-1.5 rounded-full bg-white/68 dark:bg-[#1E2025]/72 backdrop-blur-2xl border border-black/10 dark:border-white/14 ring-1 ring-inset ring-white/45 dark:ring-white/12 shadow-2xl"
  >
    {DOCK_LINKS.map(({ label, href, Icon, sections }) => {
      const active = href === '/' ? currentPath === '/' : sections.some(section => currentPath === section || currentPath.startsWith(`${section}/`));
      return (
        <a
          key={href}
          href={href}
          aria-current={active ? 'page' : undefined}
          className={`flex-1 flex flex-col items-center justify-center py-1.5 text-[10px] rounded-full transition-colors duration-300 ease-out ${
            active
              ? 'font-bold bg-[#1C1D1E] text-white dark:bg-white dark:text-[#1C1D1E]'
              : 'font-semibold text-[#1C1D1E] dark:text-white/85 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]'
          }`}
        >
          <Icon className="w-4 h-4 mb-0.5" aria-hidden="true" />
          <span>{label}</span>
        </a>
      );
    })}

    <motion.button
      type="button"
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      onClick={onOpenBrief}
      className="shrink-0 ml-1 inline-flex items-center rounded-full bg-[#F8B033]/92 backdrop-blur-xl ring-1 ring-inset ring-white/40 text-[#1C1D1E] px-4 py-2.5 text-xs font-bold whitespace-nowrap shadow-sm hover:bg-[#1C1D1E] hover:text-white transition-colors duration-300 ease-out cursor-pointer"
    >
      Let’s Talk
    </motion.button>
  </motion.nav>
));
