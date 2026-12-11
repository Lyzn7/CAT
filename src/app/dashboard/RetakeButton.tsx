"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export function RetakeButton({ pinId }: { pinId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function startRetake() {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(`/api/exam/retake/${pinId}`, { method: "POST" });
      const data = await response.json();
      if (!response.ok) throw new Error(data?.error || "Gagal memulai ulang ujian");
      router.push(`/exam/${data.sessionId}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Gagal memulai ulang ujian");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      {confirming ? (
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs text-slate-600">Hasil sebelumnya tetap tersimpan.</span>
          <button className="btn-secondary" onClick={() => setConfirming(false)} disabled={loading}>
            Batal
          </button>
          <button className="btn-primary" onClick={startRetake} disabled={loading}>
            {loading ? "Menyiapkan..." : "Mulai Ulang"}
          </button>
        </div>
      ) : (
        <button className="btn-primary" onClick={() => setConfirming(true)} disabled={loading}>
          Kerjakan Ulang
        </button>
      )}
      {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
    </div>
  );
}
