import Link from "next/link";
import type { ContentRecord } from "@/lib/content/schema";

export function ContentList({ items, basePath }: { items: ContentRecord[]; basePath: string }) {
  if (items.length === 0) return <p className="empty-state">No published items are available yet.</p>;

  return (
    <div className="content-list">
      {items.map((item) => (
        <article className="content-row" key={item.id ?? item.slug}>
          <div><p className="eyebrow">{item.category ?? item.kind}</p><h2><Link href={`${basePath}/${item.slug}`}>{item.title}</Link></h2><p>{item.summary}</p></div>
          <span aria-hidden="true">↗</span>
        </article>
      ))}
    </div>
  );
}
