export default function AdminHome() {
  return (
    <div>
      <h2 className="text-2xl mb-4">Overview</h2>
      <p className="mb-4">Summary cards, chart placeholder, and links to Visitors and Leads pages (placeholders).</p>
      <div className="space-x-4">
        <a href="/admin/visitors" className="underline">Visitors</a>
        <a href="/admin/leads" className="underline">Leads</a>
      </div>
    </div>
  );
}
