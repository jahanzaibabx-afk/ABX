import type { ReactNode } from "react";
export const metadata = { robots: { index: false, follow: false } };
export default function AdminLayout({ children }: { children: ReactNode }) {
  return <div className="admin-shell"><header className="admin-header"><strong>ABX CMS</strong><span>Private administration</span></header>{children}</div>;
}
