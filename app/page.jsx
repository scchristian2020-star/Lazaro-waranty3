"use client";
import { useState, useEffect } from "react";

const DEFAULT_TEXT = `Syarat dan Ketentuan Garansi 2 Tahun
KARTU GARANSI
Syarat dan Ketentuan Garansi!

PERHATIAN:
Kami memberikan jaminan garansi selama 2 tahun sejak tanggal pembelian.

Garansi tidak berlaku jika:
- Diperbaiki di luar layanan resmi
- Salah penggunaan atau voltase tidak sesuai
- Dimodifikasi
- Rusak karena jatuh atau kelalaian

GARANSI 1:
3 bulan pertama, sparepart gratis (1x)

GARANSI 2:
2 tahun, diskon sparepart 60%

KETENTUAN:
Kartu harus dikembalikan mengeluiluiku ustuk menumi wat haal.`;

export default function Page() {
  const [text, setText] = useState("");
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    setText(localStorage.getItem("lazaro_warranty_text") || DEFAULT_TEXT);
  }, []);

  const handleConfirm = () => {
    if (!agreed) return alert("Harap centang persetujuan dulu!");
    try { window.close(); } catch (_) {}
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-5">
      <div className="fade-in w-full max-w-sm rounded-3xl p-6"
        style={{ background: "linear-gradient(160deg,#0e1f38,#071525,#0b1a2f)" }}>

        {/* Logo */}
        <div className="flex justify-center mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Lazaro" className="h-12 object-contain"
            style={{ filter: "drop-shadow(0 0 12px rgba(37,99,235,0.6))" }}
            onError={(e) => (e.currentTarget.style.display = "none")} />
        </div>

        {/* Title */}
        <div className="text-center mb-5">
          <p className="chrome-title">GARANSI 2 TAHUN</p>
          <p className="text-xs text-blue-300/60 mt-1 tracking-wide">
            Syarat dan Ketentuan Garansi Mesin Lazaro
          </p>
        </div>

        {/* Content */}
        <div className="content-box relative rounded-2xl p-4 mb-4 overflow-hidden"
          style={{ background: "rgba(5,12,25,0.9)", border: "1px solid rgba(59,130,246,0.12)" }}>
          <div className="flex items-center gap-2 mb-3">
            <span className="w-1 h-5 rounded bg-orange-500 shadow-[0_0_8px_#f97316]" />
            <span className="text-white font-bold text-sm">Isi Garansi</span>
          </div>
          <p className="whitespace-pre-line text-blue-100/70 leading-relaxed"
            style={{ fontSize: "0.72rem" }}>
            {text}
          </p>
        </div>

        {/* Agreement */}
        <div className="rounded-2xl p-4"
          style={{ background: "rgba(6,15,32,0.85)", border: "1px solid rgba(59,130,246,0.18)" }}>

          <label className="flex items-center gap-3 cursor-pointer mb-3">
            <div className="relative flex items-center">
              <input type="checkbox" checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="appearance-none w-5 h-5 rounded border-2 border-blue-800 cursor-pointer transition-all"
                style={{ background: agreed ? "#1565c0" : "rgba(0,0,0,0.4)",
                  borderColor: agreed ? "#2196f3" : undefined }} />
              {agreed && (
                <svg className="absolute pointer-events-none" style={{ left: 4, width: 12, height: 12 }}
                  viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"
                  strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            <span className="text-sm text-blue-100/90 font-semibold select-none">
              Saya menyetujui garansi mesin
            </span>
          </label>

          <button onClick={handleConfirm} disabled={!agreed}
            className={`w-full py-3.5 rounded-full text-sm font-bold text-white transition-all
              ${agreed ? "btn-blue" : "bg-slate-800/60 text-slate-500 cursor-not-allowed"}`}>
            konfirmasi dan lanjutkan mengisi form
          </button>

          <p className="text-right text-[0.65rem] text-slate-600 mt-2">
            Hanya aktif setelah centang ✦
          </p>
        </div>
      </div>
    </div>
  );
}
