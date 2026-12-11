import { redirect, notFound } from "next/navigation";
import { requireParticipant } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { PinForm } from "./PinForm";

export const dynamic = "force-dynamic";

export default async function ExamStartPage({
  params,
}: {
  params: Promise<{ pinId: string }>;
}) {
  const { pinId } = await params;
  const participant = await requireParticipant();

  const pin = await prisma.participantPin.findUnique({
    where: { id: pinId },
    include: {
      package: { include: { packageCategories: { include: { category: true } } } },
      session: true,
    },
  });
  if (!pin || pin.participantId !== participant.id) notFound();
  if (pin.session) {
    redirect(
      pin.session.status === "IN_PROGRESS"
        ? `/exam/${pin.session.id}`
        : `/exam/${pin.session.id}/result`
    );
  }

  const totalSoal = pin.package.packageCategories.reduce(
    (sum, pc) => sum + pc.questionCount,
    0
  );

  return (
    <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-gradient-to-br from-white via-white to-green-50 px-4 py-10 sm:px-6 sm:py-14">
      <div aria-hidden="true" className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-green-100/70 blur-3xl" />
      <div className="card relative w-full max-w-lg space-y-6 rounded-[1.75rem] p-5 shadow-[0_25px_70px_-40px_rgba(21,128,61,0.45)] sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-800">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="4" width="18" height="13" rx="2" />
              <path d="M8 21h8m-4-4v4m-4-11 2 2 4-5m2 3h2" />
            </svg>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-green-700">Siap untuk mulai?</p>
            <h1 className="mt-1 text-xl font-extrabold tracking-tight text-emerald-950 sm:text-2xl">{pin.package.name}</h1>
            {pin.package.description && <p className="mt-1 text-sm leading-6 text-slate-600">{pin.package.description}</p>}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 rounded-2xl bg-green-50/80 p-4 text-sm sm:grid-cols-3">
          <div>
            <div className="text-xs text-slate-500">Durasi</div>
            <strong className="mt-0.5 block text-slate-900">{pin.package.durationMinutes} menit</strong>
          </div>
          <div>
            <div className="text-xs text-slate-500">Jumlah soal</div>
            <strong className="mt-0.5 block text-slate-900">{totalSoal} soal</strong>
          </div>
          <div className="col-span-2 border-t border-green-100 pt-2 sm:col-span-1 sm:border-0 sm:pt-0">
            <div className="text-xs text-slate-500">Kategori</div>
            <div className="mt-0.5 font-semibold text-slate-900">
            {pin.package.packageCategories
              .map((pc) => `${pc.category.name} (${pc.questionCount})`)
              .join(", ")}
            </div>
          </div>
        </div>
        <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-6 text-amber-900">
          <span aria-hidden="true" className="text-lg">⏱</span>
          <p>Timer mulai berjalan segera setelah PIN benar. Waktu tetap berjalan meskipun browser ditutup.</p>
        </div>
        <PinForm packageId={pin.packageId} />
      </div>
    </main>
  );
}
