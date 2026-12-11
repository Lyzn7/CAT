import Link from "next/link";
import type { ReactNode } from "react";

function ExamMark() {
  return (
    <div className="flex h-24 w-24 items-center justify-center rounded-[1.7rem] bg-gradient-to-br from-lime-500 to-green-700 text-white shadow-[0_18px_35px_-18px_rgba(21,128,61,0.75)]">
      <svg viewBox="0 0 64 64" aria-hidden="true" className="h-14 w-14">
        <rect x="9" y="8" width="46" height="37" rx="4" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="m17 18 2.5 2.5 4-5M29 18h17M17 29l2.5 2.5 4-5M29 29h17M27 45v7m10-7v7m-16 0h22" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
      </svg>
    </div>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="20" cy="15" r="7" />
      <path d="M6 39v-3a11 11 0 0 1 11-11h6a11 11 0 0 1 11 11v3H6Zm29-25a6 6 0 0 1 0 12m3 3a9 9 0 0 1 5 8v2h-5" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-10 w-10" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="8" y="21" width="32" height="22" rx="5" />
      <path d="M15 21v-7a9 9 0 0 1 18 0v7m-9 9v5" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

function DecorativeWaves() {
  return (
    <>
      <svg className="pointer-events-none absolute -left-12 -top-10 -z-10 w-[min(54vw,700px)] opacity-90" viewBox="0 0 700 370" fill="none" aria-hidden="true">
        <path d="M0 0h700C536 77 417 105 302 99 184 92 125 159 0 207V0Z" fill="#effbea" />
        <path d="M0 0h548C408 72 336 139 230 160 137 179 82 238 0 289V0Z" fill="#c9f1bd" />
        <path d="M0 0h389C283 55 229 124 153 151 91 174 55 224 0 259V0Z" fill="#51bd3d" />
        <path d="M0 0h275C208 44 154 92 102 114 61 131 28 160 0 190V0Z" fill="#b3eaa7" />
      </svg>
      <svg className="pointer-events-none absolute -bottom-12 -right-16 -z-10 w-[min(58vw,780px)] opacity-90" viewBox="0 0 780 430" fill="none" aria-hidden="true">
        <path d="M780 430H0c151-88 266-112 393-100 132 13 211-62 387-131v231Z" fill="#effbea" />
        <path d="M780 430H175c150-74 232-162 352-174 109-11 174-91 253-141v315Z" fill="#c8efbd" />
        <path d="M780 430H343c103-58 177-129 270-151 78-18 126-76 167-119v270Z" fill="#4dbb3d" />
        <path d="M780 430H516c88-43 147-98 206-119 23-8 42-20 58-35v154Z" fill="#a9e79a" />
      </svg>
    </>
  );
}

function DotPattern({ className }: { className: string }) {
  return <div aria-hidden="true" className={`pointer-events-none absolute h-20 w-28 opacity-90 [background-image:radial-gradient(#138b34_2px,transparent_2.5px)] [background-size:28px_28px] ${className}`} />;
}

export default function HomePage() {
  return (
    <main className="relative isolate flex min-h-screen flex-1 items-center justify-center overflow-hidden bg-white px-5 py-12 sm:px-8">
      <DecorativeWaves />
      <DotPattern className="right-8 top-8 sm:right-14 sm:top-8" />
      <DotPattern className="bottom-8 left-7 sm:bottom-10 sm:left-8" />

      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <header className="mb-10 flex flex-col items-center text-center sm:mb-12">
          <ExamMark />
          <div className="mt-5 flex w-full items-center justify-center gap-4 sm:gap-7">
            <span className="hidden h-[3px] w-16 rounded-full bg-gradient-to-r from-transparent to-lime-600 sm:block" />
            <h1 className="text-4xl font-extrabold tracking-tight text-emerald-950 sm:text-5xl lg:text-6xl">
              CAT Ujian <span className="bg-gradient-to-r from-lime-600 to-green-700 bg-clip-text text-transparent">Online</span>
            </h1>
            <span className="hidden h-[3px] w-16 rounded-full bg-gradient-to-l from-transparent to-lime-600 sm:block" />
          </div>
          <p className="mt-1 text-sm font-bold tracking-[0.18em] text-green-800 sm:text-base">by Nadistore</p>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-600 sm:text-lg">
            Computer Assisted Test untuk latihan dan ujian multi-kategori, dengan PIN dan timer otomatis.
          </p>
        </header>

        <section aria-label="Akses peserta" className="mx-auto grid max-w-5xl gap-5 sm:grid-cols-2 sm:gap-7">
          <AccessCard
            href="/register"
            title="Daftar Peserta"
            description="Belum punya akun? Daftar dengan nama, email, dan nomor telepon."
            action="Daftar Sekarang"
            icon={<PeopleIcon />}
          />
          <AccessCard
            href="/login"
            title="Login Peserta"
            description="Masuk dengan email dan nomor telepon untuk mulai mengerjakan ujian."
            action="Masuk ke Ujian"
            icon={<LockIcon />}
          />
        </section>

        <div className="mt-8 flex justify-center sm:mt-10">
          <Link
            href="/admin/login"
            className="inline-flex min-h-12 items-center gap-2 rounded-full border border-green-700 px-7 text-sm font-semibold text-green-800 transition hover:bg-green-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-200"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5" fill="currentColor">
              <path d="m19.4 13.5 1.3 1-1.3 2.2-1.6-.5a7.5 7.5 0 0 1-1.4.8l-.3 1.7h-2.6l-.3-1.7a7.5 7.5 0 0 1-1.4-.8l-1.6.5-1.3-2.2 1.3-1a7.4 7.4 0 0 1 0-1.6l-1.3-1 1.3-2.2 1.6.5a7.5 7.5 0 0 1 1.4-.8l.3-1.7h2.6l.3 1.7a7.5 7.5 0 0 1 1.4.8l1.6-.5 1.3 2.2-1.3 1a7.4 7.4 0 0 1 0 1.6ZM14.8 14a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
            </svg>
            Login Admin
          </Link>
        </div>
      </div>
    </main>
  );
}

function AccessCard({
  href,
  title,
  description,
  action,
  icon,
}: {
  href: string;
  title: string;
  description: string;
  action: string;
  icon: ReactNode;
}) {
  return (
    <article className="group rounded-[1.7rem] border border-green-100 bg-white/90 p-5 shadow-[0_20px_55px_-38px_rgba(21,128,61,0.45)] backdrop-blur-sm transition duration-200 hover:-translate-y-1 hover:border-green-200 hover:shadow-[0_24px_60px_-34px_rgba(21,128,61,0.55)] sm:p-7 lg:p-8">
      <div className="flex min-h-28 items-start gap-5 sm:gap-6">
        <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.35rem] bg-gradient-to-br from-green-50 to-lime-100 text-green-700 sm:h-24 sm:w-24">
          {icon}
        </div>
        <div className="pt-0.5">
          <h2 className="text-xl font-bold tracking-tight text-slate-950 sm:text-2xl">{title}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">{description}</p>
        </div>
      </div>
      <Link
        href={href}
        className="mt-5 flex min-h-[3.5rem] items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-lime-500 via-green-600 to-emerald-800 px-5 text-base font-bold text-white shadow-md shadow-green-800/15 transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-green-200 sm:mt-6 sm:rounded-[1.25rem] sm:text-lg"
      >
        <span className="flex-1 text-center">{action}</span>
        <ArrowIcon />
      </Link>
    </article>
  );
}
