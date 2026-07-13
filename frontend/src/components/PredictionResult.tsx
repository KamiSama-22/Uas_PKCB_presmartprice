import { 
  Smartphone, 
  Cpu, 
  Database, 
  HardDrive, 
  Battery, 
  Monitor, 
  Maximize, 
  Wifi, 
  TrendingUp,
  CheckCircle2,
  BrainCircuit,
  Sparkles,
  BarChart3
} from "lucide-react";
import type {
  PredictionRequest,
  PredictionResponse,
} from "../types/prediction";

interface Props {
  result: PredictionResponse | null;
  input: PredictionRequest | null;
}

export default function PredictionResult({ result, input }: Props) {
  // Empty State UI
  if (!result) {
    return (
      <div className="bg-slate-900 rounded-3xl shadow-2xl shadow-indigo-900/20 p-8 border border-slate-800 flex flex-col items-center justify-center min-h-[500px] text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900/20 via-slate-900/0 to-slate-900/0 pointer-events-none"></div>
        
        <div className="bg-slate-800/50 p-6 rounded-full mb-6 border border-slate-700/50 shadow-inner">
          <BarChart3 size={48} className="text-indigo-400/50" strokeWidth={1.5} />
        </div>
        
        <h2 className="text-2xl font-bold mb-3 text-slate-200">Menunggu Hasil Prediksi</h2>
        <p className="text-slate-400 max-w-sm leading-relaxed">
          Isi spesifikasi smartphone di form terlebih dahulu, lalu klik tombol <br />
          <span className="font-semibold text-indigo-300 mt-1 inline-block">Prediksi Harga Sekarang</span>
        </p>
      </div>
    );
  }

  const rupiah = new Intl.NumberFormat("id-ID").format(
    result.predicted_price_idr,
  );

  const usd = new Intl.NumberFormat("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(result.predicted_price_usd);

  return (
    <div className="bg-slate-900 rounded-3xl shadow-2xl shadow-indigo-900/20 p-8 border border-slate-800 relative overflow-hidden">
      {/* Background Glow Effect */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-72 h-72 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-3 mb-6">
          <TrendingUp className="text-indigo-400" size={28} />
          <h2 className="text-2xl font-bold text-slate-50">Hasil Prediksi</h2>
        </div>

        {/* Price Card */}
        <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-3xl p-8 mb-8 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute -right-4 -top-4 text-indigo-500/10 pointer-events-none">
            <Sparkles size={120} strokeWidth={1} />
          </div>
          
          <p className="text-indigo-200/80 font-medium mb-2 flex items-center gap-2">
            <Sparkles size={16} />
            Estimasi Harga Pasar
          </p>
          
          <h1 className="text-4xl md:text-5xl font-bold text-indigo-300 tracking-tight">
            Rp {rupiah}
          </h1>
          
          <p className="text-slate-400 mt-3 font-medium text-lg">
            ≈ ${usd}
          </p>
        </div>

        {/* Status & Model */}
        <div className="flex flex-col gap-4 mb-8 bg-slate-800/30 p-5 rounded-2xl border border-slate-700/50">
          <div className="flex justify-between items-center border-b border-slate-700/50 pb-3">
            <span className="text-slate-400 text-sm">Model AI</span>
            <span className="font-semibold text-slate-200 bg-slate-800 px-3 py-1 rounded-lg text-sm border border-slate-700">
              {result.model}
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Status</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1.5 bg-emerald-400/10 px-3 py-1 rounded-lg text-sm border border-emerald-400/20">
              <CheckCircle2 size={16} />
              Prediksi Berhasil
            </span>
          </div>
        </div>

        {/* Prediction Summary Grid */}
        <h3 className="text-lg font-bold mb-4 text-slate-200 flex items-center gap-2">
          <Smartphone size={18} className="text-indigo-400" />
          Ringkasan Spesifikasi
        </h3>

        <div className="grid grid-cols-2 gap-3 mb-8">
          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <Smartphone size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">Brand</p>
            </div>
            <p className="font-semibold text-slate-200">{input?.brand}</p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <Cpu size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">Chipset</p>
            </div>
            <p className="font-semibold text-slate-200 truncate" title={input?.chipset}>{input?.chipset}</p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <Database size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">RAM</p>
            </div>
            <p className="font-semibold text-slate-200">{input?.ram_gb} GB</p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <HardDrive size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">Storage</p>
            </div>
            <p className="font-semibold text-slate-200">
              {input?.storage_gb === 1024 ? "1 TB" : `${input?.storage_gb} GB`}
            </p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <Battery size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">Battery</p>
            </div>
            <p className="font-semibold text-slate-200">{input?.battery_mah} mAh</p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <Monitor size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">Display</p>
            </div>
            <p className="font-semibold text-slate-200">{input?.display_category}</p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <Maximize size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">Screen Size</p>
            </div>
            <p className="font-semibold text-slate-200">{input?.display_size}"</p>
          </div>

          <div className="bg-slate-800/40 p-4 rounded-xl border border-slate-700/50 hover:bg-slate-800/60 transition">
            <div className="flex items-center gap-2 mb-1.5">
              <Wifi size={14} className="text-indigo-400" />
              <p className="text-slate-400 text-xs font-medium">Network</p>
            </div>
            <p className="font-semibold text-slate-200">{input?.is_5g ? "5G Ready" : "4G Only"}</p>
          </div>
        </div>

        {/* AI Analysis */}
        <h3 className="text-lg font-bold mb-4 text-slate-200 flex items-center gap-2">
          <BrainCircuit size={18} className="text-indigo-400" />
          AI Market Analysis
        </h3>

        <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50 relative">
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-500 rounded-l-2xl opacity-50"></div>
          <p className="leading-relaxed text-slate-300 text-sm md:text-base">
            {result.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}