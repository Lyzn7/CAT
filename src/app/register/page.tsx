"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Gagal mendaftar");
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-white via-white to-green-50 px-4 py-10 sm:px-6 sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-lime-100/80 blur-3xl" />
      <div className="card relative w-full max-w-md overflow-hidden rounded-[1.75rem] p-6 shadow-[0_25px_70px_-40px_rgba(21,128,61,0.45)] sm:p-9">
        <div className="mb-7">
          <Link href="/" className="mb-7 inline-flex items-center gap-2 text-sm font-semibold text-green-800 hover:text-green-950">
            <span aria-hidden="true">←</span> Beranda
          </Link>
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-800">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="9" cy="8" r="4" />
              <path d="M2.5 21a6.5 6.5 0 0 1 13 0m3-13v8m-4-4h8" />
            </svg>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">Daftar Peserta</h1>
          <p className="mt-2 text-sm leading-6 text-slate-600">Buat akun dengan nama, email, dan nomor telepon.</p>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <Field label="Nama Lengkap">
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="input"
              autoComplete="name"
            />
          </Field>
          <Field label="Email">
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="input"
              autoComplete="email"
            />
          </Field>
          <Field label="No Telpon">
            <input
              required
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="input"
              autoComplete="tel"
              placeholder="08xxxxxxxxxx"
            />
          </Field>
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
            {loading ? "Mendaftar..." : "Daftar"}
          </button>
        </form>
        <div className="text-sm text-zinc-600 text-center">
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-green-800 hover:text-green-950">
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      {children}
    </label>
  );
}
