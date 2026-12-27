import type { ReactNode } from "react";
import { requireAdmin } from "@/lib/auth/require-admin";
export const metadata = { robots: { index: false, follow: false } };
export default async function AdminLayout({ children }: { children: ReactNode }) {
  await requireAdmin();
  return <div className="admin-shell"><header className="admin-header"><strong>ABX CMS</strong><span>Private administration</span></header>{children}</div>;
}
