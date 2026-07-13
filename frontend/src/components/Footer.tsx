import { Cpu } from "lucide-react";

export default function Footer() {
  return (
    <footer className="text-center py-10 border-t border-slate-800/60 mt-auto">
      <div className="flex flex-col items-center justify-center gap-3">
        <div className="bg-slate-800/50 p-2 rounded-full">
          <Cpu size={16} className="text-indigo-500/50" strokeWidth={1.5} />
        </div>
        <p className="text-sm text-slate-500 flex items-center gap-2">
          PKB Project 2026 
          <span className="text-slate-700">•</span> 
          <span className="text-slate-400">Random Forest Regressor</span>
        </p>
      </div>
    </footer>
  );
}