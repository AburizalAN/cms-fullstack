import { CyberDecodeText, ScrollReveal } from "@/components/reusable/Animation";

const Footer = () => {
  return (
    <ScrollReveal direction="up" once>
      <footer className="max-w-7xl mx-auto mt-28 pt-8 px-6 border-t border-slate-200 dark:border-cyan-500/15 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-slate-500">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-600 dark:bg-cyan-400 shadow-[0_0_8px_rgba(8,145,178,0.5)] dark:shadow-[0_0_8px_#22d3ee]" />
          <span className="text-slate-900 dark:text-slate-300 font-semibold">aan.</span>
          <CyberDecodeText text="// SYSTEM.ONLINE" />
        </div>
        <div>
          &copy; {new Date().getFullYear()} Aburizal Adi Nugroho. All rights reserved.
        </div>
      </footer>
    </ScrollReveal>
  );
};

export default Footer;
