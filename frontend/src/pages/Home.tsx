import { useState } from "react";
import Header from "../components/Header";
import PredictionForm from "../components/PredictionForm";
import PredictionResult from "../components/PredictionResult";
import Footer from "../components/Footer";

import type {
  PredictionRequest,
  PredictionResponse,
} from "../types/prediction";

export default function Home() {
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [lastInput, setLastInput] = useState<PredictionRequest | null>(null);

  return (
    // Mengubah background terang menjadi gelap dan mengatur warna text default
    <div className="min-h-screen bg-slate-950 text-slate-200 relative selection:bg-indigo-500/30">
      
      {/* Efek Ambient Glow Global di Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-[30%] -left-[10%] w-[60%] h-[60%] rounded-full bg-indigo-900/10 blur-[120px]"></div>
        <div className="absolute -bottom-[30%] -right-[10%] w-[60%] h-[60%] rounded-full bg-blue-900/10 blur-[120px]"></div>
      </div>

      {/* Wrapper utama agar Footer selalu terdorong ke bawah jika konten sedikit */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <Header />

        <main className="flex-grow max-w-7xl mx-auto p-4 md:p-8 w-full">
          {/* Menambahkan items-start agar form tidak memanjang ikut tinggi result card */}
          <div className="grid lg:grid-cols-2 gap-6 md:gap-8 items-start">
            <PredictionForm
              onResult={(prediction, input) => {
                setResult(prediction);
                setLastInput(input);
              }}
            />

            <PredictionResult 
              result={result} 
              input={lastInput} 
            />
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
}