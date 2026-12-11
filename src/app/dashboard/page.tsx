import Link from "next/link";
import { requireParticipant } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { LogoutButton } from "./LogoutButton";
import { RetakeButton } from "./RetakeButton";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const participant = await requireParticipant();
  const pins = await prisma.participantPin.findMany({
    where: { participantId: participant.id },
    include: {
      package: { include: { packageCategories: { include: { category: true } } } },
      session: { select: { id: true, status: true, totalScore: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  const attempts = new Map<string, number>();
  const packageAttempts = new Map<string, typeof pins>();
  for (const pin of pins) {
    packageAttempts.set(pin.packageId, [...(packageAttempts.get(pin.packageId) ?? []), pin]);
  }
  for (const packagePins of packageAttempts.values()) {
    [...packagePins].reverse().forEach((pin, index) => attempts.set(pin.id, index + 1));
  }

  return (
    <>
      <header className="border-b border-green-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-800">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="4" width="18" height="13" rx="2" />
                <path d="M8 21h8m-4-4v4m-4-11 2 2 4-5m2 3h2" />
              </svg>
            </div>
            <div className="min-w-0">
              <h1 className="font-bold tracking-tight text-emerald-950 sm:text-lg">CAT Ujian Online</h1>
              <p className="truncate text-xs text-green-800">by Nadistore · Halo, {participant.name}</p>
            </div>
          </div>
          <LogoutButton />
        </div>
      </header>

      <main className="flex-1">
        <div className="mx-auto max-w-6xl space-y-7 px-4 py-7 sm:px-6 sm:py-10">
          <section className="relative overflow-hidden rounded-[1.75rem] border border-green-100 bg-gradient-to-br from-white via-green-50 to-lime-100 p-6 shadow-[0_20px_55px_-40px_rgba(21,128,61,0.5)] sm:p-9">
            <div className="relative z-10 max-w-2xl">
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-green-200 bg-white/80 px-3 py-1 text-xs font-semibold text-green-800">
                <span className="h-2 w-2 rounded-full bg-green-500" /> Area Peserta
              </div>
              <h2 className="text-2xl font-extrabold tracking-tight text-emerald-950 sm:text-3xl">Paket latihan dan ujianmu</h2>
              <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">
                Lanjutkan ujian yang tertunda, tinjau hasil, atau mulai percobaan baru. Hasil percobaan sebelumnya tetap tersimpan.
              </p>
            </div>
            <div aria-hidden="true" className="absolute -right-10 -top-16 h-56 w-56 rounded-full border-[28px] border-white/50 sm:right-8 sm:top-1 sm:h-64 sm:w-64" />
          </section>

          {pins.length === 0 ? (
            <div className="card mx-auto max-w-2xl p-8 text-center sm:p-12">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M5 4h14v16H5zM8 8h8M8 12h8m-8 4h5" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-bold text-slate-900">Belum ada paket untukmu</h3>
              <p className="mx-auto mt-1 max-w-md text-sm leading-6 text-slate-600">
                Hubungi admin untuk mendapatkan akses ke paket ujian. Paket yang diberikan akan muncul di sini.
              </p>
            </div>
          ) : (
            <section aria-label="Daftar paket" className="grid gap-5 md:grid-cols-2">
              {pins.map((pin) => {
                const totalSoal = pin.package.packageCategories.reduce(
                  (sum, item) => sum + item.questionCount,
                  0,
                );
                const status = pin.session?.status;
                const statusLabel = status === "IN_PROGRESS"
                  ? "Sedang dikerjakan"
                  : status === "SUBMITTED"
                    ? "Selesai"
                    : status === "EXPIRED"
                      ? "Waktu habis"
                      : "Siap dimulai";
                const statusStyle = status === "IN_PROGRESS"
                  ? "bg-emerald-100 text-emerald-800"
                  : status === "SUBMITTED"
                    ? "bg-green-50 text-green-800"
                    : status === "EXPIRED"
                      ? "bg-amber-50 text-amber-800"
                      : "bg-slate-100 text-slate-700";

                return (
                  <article key={pin.id} className="card flex h-full flex-col overflow-hidden transition duration-200 hover:-translate-y-0.5 hover:border-green-200 hover:shadow-lg">
                    <div className="flex-1 space-y-5 p-5 sm:p-6">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-green-700">
                            Percobaan {attempts.get(pin.id) ?? 1}
                          </p>
                          <h3 className="text-lg font-bold leading-snug text-slate-950 sm:text-xl">{pin.package.name}</h3>
                        </div>
                        <span className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${statusStyle}`}>
                          {statusLabel}
                        </span>
                      </div>

                      {pin.package.description && (
                        <p className="text-sm leading-6 text-slate-600">{pin.package.description}</p>
                      )}

                      <div className="grid grid-cols-2 gap-3 rounded-2xl bg-green-50/70 p-4 text-sm">
                        <div>
                          <div className="text-xs text-slate-500">Durasi</div>
                          <div className="mt-0.5 font-semibold text-slate-800">{pin.package.durationMinutes} menit</div>
                        </div>
                        <div>
                          <div className="text-xs text-slate-500">Jumlah soal</div>
                          <div className="mt-0.5 font-semibold text-slate-800">{totalSoal} soal</div>
                        </div>
                        <div className="col-span-2 border-t border-green-100 pt-2">
                          <div className="text-xs text-slate-500">Kategori</div>
                          <div className="mt-1 flex flex-wrap gap-1.5">
                            {pin.package.packageCategories.map((item) => (
                              <span key={item.category.id} className="rounded-full border border-green-100 bg-white px-2.5 py-1 text-xs font-medium text-green-900">
                                {item.category.name} · {item.questionCount}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 border-t border-green-50 bg-white/70 p-5 sm:px-6">
                      {status === "SUBMITTED" || status === "EXPIRED" ? (
                        <>
                          <Link href={`/exam/${pin.session?.id}/result`} className="btn-secondary">
                            Lihat Hasil · {pin.session?.totalScore} poin
                          </Link>
                          <RetakeButton pinId={pin.id} />
                        </>
                      ) : status === "IN_PROGRESS" ? (
                        <Link href={`/exam/${pin.session?.id}`} className="btn-primary min-h-10">
                          Lanjutkan Ujian
                        </Link>
                      ) : (
                        <Link href={`/exam/start/${pin.id}`} className="btn-primary min-h-10">
                          Mulai Ujian
                        </Link>
                      )}
                    </div>
                  </article>
                );
              })}
            </section>
          )}
        </div>
      </main>
    </>
  );
}
