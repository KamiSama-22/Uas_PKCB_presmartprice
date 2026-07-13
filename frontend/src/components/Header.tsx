import { Bot, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-slate-900/80 backdrop-blur-md border-b border-slate-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center gap-4 p-5">
        <div className="bg-gradient-to-br from-indigo-500/20 to-blue-500/20 p-3 rounded-2xl border border-indigo-500/20 shadow-lg shadow-indigo-900/20">
          <Bot size={32} className="text-indigo-400" strokeWidth={1.5} />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-blue-400 tracking-tight">
            Prediksi Harga Smartphone
          </h1>
          <p className="text-slate-400 text-sm mt-1.5 flex items-center gap-1.5 font-medium">
            <Sparkles size={14} className="text-blue-400" />
            AI by Random Forest Regressor & Gemini AI
          </p>
        </div>
      </div>
    </header>
  );
}