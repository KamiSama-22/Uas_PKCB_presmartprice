import { 
  Smartphone, 
  Cpu, 
  Database, 
  HardDrive, 
  Battery, 
  Maximize, 
  Monitor, 
  Wifi, 
  Calendar,
  Sparkles,
  Loader2
} from "lucide-react";
import { useEffect, useState } from "react";
import api from "../services/api";
import type {
  PredictionRequest,
  PredictionResponse,
} from "../types/prediction";

interface Props {
  onResult: (
    result: PredictionResponse,
    input: PredictionRequest,
  ) => void;
}

interface ChipsetRule {
  ram: number[];
  storage: number[];
  battery: number[];
  display: string[];
  screen: number[];
  network: number[];
}

interface BrandRules {
  chipsets: Record<string, ChipsetRule>;
}

export default function PredictionForm({ onResult }: Props) {
  const [brands, setBrands] = useState<string[]>([]);
  const [chipsets, setChipsets] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const [ramOptions, setRamOptions] = useState<number[]>([]);
  const [storageOptions, setStorageOptions] = useState<number[]>([]);
  const [batteryOptions, setBatteryOptions] = useState<number[]>([]);
  const [displaySizeOptions, setDisplaySizeOptions] = useState<number[]>([]);
  const [displayOptions, setDisplayOptions] = useState<string[]>([]);
  const [networkOptions, setNetworkOptions] = useState<number[]>([]);
  const [rules, setRules] = useState<BrandRules | null>(null);

  const [form, setForm] = useState<PredictionRequest>({
    brand: "",
    chipset: "",
    ram_gb: 8,
    storage_gb: 256,
    battery_mah: 5000,
    display_size: 6.7,
    display_category: "",
    is_5g: 1,
    prediction_days: 45,
  });

  useEffect(() => {
    async function load() {
      const brandsRes = await api.get("/brands");

      setBrands(brandsRes.data);

      setForm((prev) => ({
        ...prev,
        brand: brandsRes.data[0],
      }));
    }

    load();
  }, []);

  useEffect(() => {
    if (!rules || !form.chipset) return;

    const chipsetRule = rules.chipsets[form.chipset];

    if (!chipsetRule) return;

    setRamOptions(chipsetRule.ram);
    setStorageOptions(chipsetRule.storage);
    setBatteryOptions(chipsetRule.battery);
    setDisplaySizeOptions(chipsetRule.screen);
    setDisplayOptions(chipsetRule.display);
    setNetworkOptions(chipsetRule.network);

    setForm((prev) => ({
      ...prev,
      ram_gb: chipsetRule.ram[0],
      storage_gb: chipsetRule.storage[0],
      battery_mah: chipsetRule.battery[0],
      display_size: chipsetRule.screen[0],
      display_category: chipsetRule.display[0],
      is_5g: chipsetRule.network[0],
    }));
  }, [form.chipset, rules]);

  useEffect(() => {
    if (!form.brand) return;

    api.get(`/rules/${form.brand}`).then((res) => {
      setRules(res.data);

      const chipsetList = Object.keys(res.data.chipsets);

      setChipsets(chipsetList);

      setForm((prev) => ({
        ...prev,
        chipset: chipsetList[0],
      }));
    });
  }, [form.brand]);

  async function predict() {
    console.log("Button clicked");
    console.log(form);

    try {
      setLoading(true);

      const res = await api.post("/predict", form);

      console.log(res.data);

      onResult(res.data, form);
    } catch (err: any) {
      console.log(err);
      console.log(err.response);
      console.log(err.message);

      alert(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Styling untuk tema dark soft purple/blue
  const selectStyle = "w-full border border-indigo-500/20 bg-slate-800/80 hover:bg-slate-700/80 rounded-xl p-3 text-slate-100 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-inner backdrop-blur-sm";
  const labelStyle = "flex items-center gap-2 text-sm font-medium text-indigo-200/90 mb-2";
  const optionStyle = "bg-slate-800 text-slate-100"; // Agar isi dropdown tetap gelap di semua browser

  return (
    <div className="bg-slate-900 rounded-3xl shadow-2xl shadow-indigo-900/20 p-8 border border-slate-800 relative overflow-hidden">
      {/* Background Glow Effect (Soft) */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-64 h-64 rounded-full bg-indigo-600/10 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-64 h-64 rounded-full bg-blue-600/10 blur-3xl pointer-events-none"></div>

      <div className="relative z-10">
        <div className="flex items-center gap-4 mb-8 pb-6 border-b border-slate-800">
          <div className="bg-indigo-500/10 p-3.5 rounded-2xl text-indigo-400 ring-1 ring-indigo-500/20 shadow-lg shadow-indigo-500/10">
            <Smartphone size={28} strokeWidth={1.5} />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-50 tracking-tight">Smartphone Specs</h2>
            <p className="text-sm text-slate-400 mt-1">Konfigurasi spesifikasi untuk prediksi harga pasar.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Brand */}
          <div className="md:col-span-2">
            <label className={labelStyle}>
              <Smartphone size={16} className="text-indigo-400" />
              Brand
            </label>
            <select
              className={selectStyle}
              value={form.brand}
              onChange={(e) => setForm({ ...form, brand: e.target.value })}
            >
              {brands.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Chipset */}
          <div className="md:col-span-2">
            <label className={labelStyle}>
              <Cpu size={16} className="text-indigo-400" />
              Chipset
            </label>
            <select
              className={selectStyle}
              value={form.chipset}
              onChange={(e) => setForm({ ...form, chipset: e.target.value })}
            >
              {chipsets.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* RAM */}
          <div>
            <label className={labelStyle}>
              <Database size={16} className="text-indigo-400" />
              RAM
            </label>
            <select
              className={selectStyle}
              value={form.ram_gb}
              onChange={(e) =>
                setForm({ ...form, ram_gb: Number(e.target.value) })
              }
            >
              {ramOptions.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item} GB
                </option>
              ))}
            </select>
          </div>

          {/* Storage */}
          <div>
            <label className={labelStyle}>
              <HardDrive size={16} className="text-indigo-400" />
              Storage
            </label>
            <select
              className={selectStyle}
              value={form.storage_gb}
              onChange={(e) =>
                setForm({ ...form, storage_gb: Number(e.target.value) })
              }
            >
              {storageOptions.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item === 1024 ? "1 TB" : `${item} GB`}
                </option>
              ))}
            </select>
          </div>

          {/* Battery */}
          <div>
            <label className={labelStyle}>
              <Battery size={16} className="text-indigo-400" />
              Battery
            </label>
            <select
              className={selectStyle}
              value={form.battery_mah}
              onChange={(e) =>
                setForm({ ...form, battery_mah: Number(e.target.value) })
              }
            >
              {batteryOptions.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item} mAh
                </option>
              ))}
            </select>
          </div>

          {/* Display Size */}
          <div>
            <label className={labelStyle}>
              <Maximize size={16} className="text-indigo-400" />
              Screen Size
            </label>
            <select
              className={selectStyle}
              value={form.display_size}
              onChange={(e) =>
                setForm({ ...form, display_size: Number(e.target.value) })
              }
            >
              {displaySizeOptions.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item}"
                </option>
              ))}
            </select>
          </div>

          {/* Display Type */}
          <div>
            <label className={labelStyle}>
              <Monitor size={16} className="text-indigo-400" />
              Display Type
            </label>
            <select
              className={selectStyle}
              value={form.display_category}
              onChange={(e) =>
                setForm({ ...form, display_category: e.target.value })
              }
            >
              {displayOptions.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* 5G Network */}
          <div>
            <label className={labelStyle}>
              <Wifi size={16} className="text-indigo-400" />
              Network
            </label>
            <select
              className={selectStyle}
              value={form.is_5g}
              onChange={(e) =>
                setForm({ ...form, is_5g: Number(e.target.value) })
              }
            >
              {networkOptions.map((item) => (
                <option key={item} value={item} className={optionStyle}>
                  {item === 1 ? "5G Ready" : "4G Only"}
                </option>
              ))}
            </select>
          </div>

          {/* Prediction Time */}
          <div className="md:col-span-2 pt-6 border-t border-slate-800/80 mt-2">
            <label className={labelStyle}>
              <Calendar size={16} className="text-indigo-400" />
              Target Waktu Prediksi
            </label>
            <select
              className={selectStyle}
              value={form.prediction_days}
              onChange={(e) =>
                setForm({
                  ...form,
                  prediction_days: Number(e.target.value),
                })
              }
            >
              <option value={30} className={optionStyle}>30 Days</option>
              <option value={45} className={optionStyle}>45 Days</option>
              <option value={60} className={optionStyle}>60 Days</option>
              <option value={90} className={optionStyle}>90 Days</option>
              <option value={180} className={optionStyle}>180 Days</option>
            </select>
          </div>
        </div>

        <button
          onClick={predict}
          disabled={loading}
          className="mt-8 w-full bg-gradient-to-r from-indigo-500 to-blue-600 hover:from-indigo-400 hover:to-blue-500 disabled:from-slate-700 disabled:to-slate-700 disabled:text-slate-500 text-white py-4 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 flex items-center justify-center gap-2 border border-indigo-400/20"
        >
          {loading ? (
            <>
              <Loader2 className="animate-spin text-indigo-200" size={20} />
              <span className="text-indigo-50">Memproses Prediksi...</span>
            </>
          ) : (
            <>
              <Sparkles size={20} className="text-indigo-100" />
              <span>Prediksi Harga Sekarang</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}