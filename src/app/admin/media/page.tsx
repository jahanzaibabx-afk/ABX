import { requireAdmin } from "@/lib/auth/require-admin";

export default async function AdminMediaPage() {
  const { supabase } = await requireAdmin();
  const { data, error } = await supabase.storage
    .from("abx-media")
    .list("", {
      limit: 100,
      sortBy: { column: "created_at", order: "desc" },
    });

  if (error) throw new Error("Unable to load media library.");

  return (
    <main className="admin-main">
      <p className="eyebrow">CMS</p>
      <h1>Media library</h1>
      <p>
        Storage listing is read-only until upload validation and owner-approved
        media policies are configured.
      </p>
      <ul className="admin-content-list">
        {(data ?? []).map((file) => (
          <li key={file.id ?? file.name}>
            {file.name}
            <span>
              {file.metadata?.size
                ? `${Math.round(file.metadata.size / 1024)} KB`
                : ""}
            </span>
          </li>
        ))}
      </ul>
    </main>
  );
}
