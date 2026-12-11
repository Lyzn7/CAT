"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { LoadingOverlay } from "@/components/LoadingOverlay";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const submissionInProgress = useRef(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submissionInProgress.current) return;
    submissionInProgress.current = true;
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, phone }),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        throw new Error(
          data?.error ||
            (res.status >= 500
              ? "Server sedang bermasalah saat login. Coba lagi sebentar."
              : "Email atau nomor telepon tidak cocok."),
        );
      }
      if (!data?.ok) throw new Error("Server mengirim respons login yang tidak lengkap. Coba lagi.");
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      submissionInProgress.current = false;
      setLoading(false);
    }
  }

  return (
    <main aria-busy={loading} className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-white via-white to-green-50 px-4 py-10 sm:px-6 sm:py-14">
      <LoadingOverlay
        open={loading}
        title="Sedang masuk..."
        message="Kami sedang memeriksa data akunmu. Mohon tunggu dan jangan kirim ulang."
      />
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-green-100/70 blur-3xl" />
      <div className="card relative w-full max-w-md overflow-hidden rounded-[1.75rem] p-6 shadow-[0_25px_70px_-40px_rgba(21,128,61,0.45)] sm:p-9">
        <div className="mb-7">
          <Link href="/" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950">
            <span aria-hidden="true">←</span> Beranda
          </Link>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="10" width="16" height="11" rx="2" />
              <path d="M8 10V7a4 4 0 0 1 8 0v3m-4 5v2" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">Login Peserta</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Masuk dengan email dan nomor telepon yang terdaftar.</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="label">Email</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              autoComplete="email"
            />
          </label>
          <label className="block">
            <span className="label">Nomor telepon</span>
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input"
              autoComplete="tel"
            />
          </label>
          {error && (
            <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="btn-primary w-full py-3"
          >
            {loading ? "Memproses..." : "Login"}
          </button>
        </form>
        <div className="text-sm text-zinc-600 text-center">
          Belum punya akun?{" "}
          <Link href="/register" className="font-semibold text-green-800 hover:text-green-950">
            Daftar
          </Link>
        </div>
      </div>
    </main>
  );
}
