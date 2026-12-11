import Link from "next/link";
import { getCurrentAdmin } from "@/lib/auth";
import { AdminLogoutButton } from "./AdminLogoutButton";

export const dynamic = "force-dynamic";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const admin = await getCurrentAdmin();
  if (!admin) return <>{children}</>;

  return (
    <div className="flex min-h-0 flex-1 flex-col lg:flex-row">
      <aside className="border-b border-green-100 bg-white p-3 lg:w-60 lg:shrink-0 lg:border-b-0 lg:border-r lg:p-4">
        <div className="mb-2 flex items-center justify-between gap-3 px-2 py-2 lg:mb-4 lg:block">
          <div>
            <div className="font-bold tracking-tight text-emerald-950">Admin Panel</div>
            <div className="max-w-40 truncate text-xs text-zinc-500 lg:max-w-full">{admin.email}</div>
          </div>
          <div className="lg:hidden"><AdminLogoutButton /></div>
        </div>
        <nav aria-label="Navigasi admin" className="flex gap-1 overflow-x-auto pb-1 lg:flex-col lg:overflow-visible lg:pb-0">
          <NavLink href="/admin">Dashboard</NavLink>
          <NavLink href="/admin/categories">Kategori</NavLink>
          <NavLink href="/admin/questions">Soal</NavLink>
          <NavLink href="/admin/packages">Paket</NavLink>
          <NavLink href="/admin/pins">PIN Peserta</NavLink>
          <NavLink href="/admin/results">Hasil Ujian</NavLink>
        </nav>
        <div className="hidden pt-4 lg:block">
          <AdminLogoutButton />
        </div>
      </aside>
      <div className="flex-1 min-w-0">{children}</div>
    </div>
  );
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className="block shrink-0 whitespace-nowrap rounded-xl px-3 py-2 text-sm font-medium text-zinc-700 transition hover:bg-green-50 hover:text-green-900 lg:shrink lg:whitespace-normal"
    >
      {children}
    </Link>
  );
}
