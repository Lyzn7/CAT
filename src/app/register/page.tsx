"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { LoadingOverlay } from "@/components/LoadingOverlay";

type RegisterField = "name" | "email" | "phone";
type FieldErrors = Partial<Record<RegisterField, string>>;

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const submissionInProgress = useRef(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submissionInProgress.current) return;
    setError(null);
    setFieldErrors({});

    const normalized = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
    };
    const validationErrors: FieldErrors = {};
    if (normalized.name.length < 2) validationErrors.name = "Nama harus berisi minimal 2 karakter.";
    else if (normalized.name.length > 120) validationErrors.name = "Nama maksimal 120 karakter.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized.email)) {
      validationErrors.email = "Format email belum benar. Contoh: nama@email.com.";
    } else if (normalized.email.length > 160) {
      validationErrors.email = "Email maksimal 160 karakter.";
    }
    if (!/^\+?[\d\s().-]+$/.test(normalized.phone) || normalized.phone.replace(/\D/g, "").length < 6) {
      validationErrors.phone = "Masukkan nomor telepon yang valid, minimal 6 angka.";
    } else if (normalized.phone.length > 40) {
      validationErrors.phone = "Nomor telepon maksimal 40 karakter.";
    }
    if (Object.keys(validationErrors).length) {
      setFieldErrors(validationErrors);
      return;
    }

    submissionInProgress.current = true;
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(normalized),
      });
      const data = await res.json().catch(() => null);
      if (!res.ok) {
        if (res.status === 409) {
          setFieldErrors({ email: "Email ini sudah terdaftar. Silakan login atau gunakan email lain." });
          return;
        }
        const serverErrors = data?.details?.fieldErrors as Record<string, string[] | undefined> | undefined;
        if (serverErrors) {
          const mapped: FieldErrors = {};
          if (serverErrors.name?.length) mapped.name = "Periksa nama. Isinya harus 2–120 karakter.";
          if (serverErrors.email?.length) mapped.email = "Format email belum benar. Periksa kembali alamat email.";
          if (serverErrors.phone?.length) mapped.phone = "Nomor telepon harus berisi 6–40 karakter.";
          if (Object.keys(mapped).length) {
            setFieldErrors(mapped);
            return;
          }
        }
        throw new Error(data?.error || "Pendaftaran gagal. Periksa koneksi lalu coba lagi.");
      }
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Server tidak merespons dengan benar. Coba lagi sebentar.");
    } finally {
      submissionInProgress.current = false;
      setLoading(false);
    }
  }

  return (
    <main aria-busy={loading} className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-white via-white to-green-50 px-4 py-10 sm:px-6 sm:py-14">
      <LoadingOverlay
        open={loading}
        title="Sedang membuat akun..."
        message="Pendaftaranmu sedang diproses. Mohon tunggu dan jangan kirim ulang."
      />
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
        <form onSubmit={onSubmit} noValidate className="space-y-4">
          <Field id="register-name" label="Nama Lengkap" error={fieldErrors.name}>
            <input
              id="register-name"
              required
              type="text"
              maxLength={120}
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setFieldErrors((current) => ({ ...current, name: undefined }));
              }}
              className="input"
              aria-invalid={Boolean(fieldErrors.name)}
              aria-describedby={fieldErrors.name ? "register-name-error" : undefined}
              autoComplete="name"
            />
          </Field>
          <Field id="register-email" label="Email" error={fieldErrors.email}>
            <input
              id="register-email"
              required
              type="email"
              maxLength={160}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setFieldErrors((current) => ({ ...current, email: undefined }));
              }}
              className="input"
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "register-email-error" : undefined}
              autoComplete="email"
              autoCapitalize="none"
            />
          </Field>
          <Field id="register-phone" label="Nomor Telepon" error={fieldErrors.phone}>
            <input
              id="register-phone"
              required
              type="tel"
              minLength={6}
              maxLength={40}
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                setFieldErrors((current) => ({ ...current, phone: undefined }));
              }}
              className="input"
              aria-invalid={Boolean(fieldErrors.phone)}
              aria-describedby={fieldErrors.phone ? "register-phone-error" : undefined}
              autoComplete="tel"
              inputMode="tel"
              placeholder="08xxxxxxxxxx atau +62xxxxxxxxxx"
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

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="block">
        <span className="label">{label}</span>
        {children}
      </label>
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-700">{error}</p>}
    </div>
  );
}
