import React from "react";

export const metadata = { title: "Admin" };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div>
      <header className="p-4 flex justify-between items-center bg-neutral-900 text-white">
        <h1 className="text-lg">Admin</h1>
        <form
          action="/api/admin/logout"
          method="post"
          onSubmit={async (e) => {
            e.preventDefault();
            await fetch("/api/admin/logout", { method: "POST" });
            window.location.href = "/admin/login";
          }}
        >
          <button className="text-sm underline">Logout</button>
        </form>
      </header>
      <main className="p-6">{children}</main>
    </div>
  );
}
