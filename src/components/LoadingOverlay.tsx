export function LoadingOverlay({
  open,
  title,
  message,
}: {
  open: boolean;
  title: string;
  message: string;
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/30 px-4 backdrop-blur-sm">
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="w-full max-w-sm rounded-3xl border border-green-100 bg-white p-7 text-center shadow-2xl shadow-emerald-950/20 sm:p-9"
      >
        <div
          aria-hidden="true"
          className="mx-auto h-12 w-12 animate-spin rounded-full border-[3px] border-green-100 border-t-green-700"
        />
        <h2 className="mt-5 text-lg font-bold text-emerald-950">{title}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">{message}</p>
      </div>
    </div>
  );
}
