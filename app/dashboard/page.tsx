import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";
import { LogOut, User } from "lucide-react";

export const metadata = {
  title: "Dashboard",
  description: "Your portfolio dashboard",
};

export default async function DashboardPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/auth/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800">
      <nav className="border-b border-slate-700 bg-slate-800/50 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-white">Portfolio</h1>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/auth/login" });
              }}
            >
              <button
                type="submit"
                className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </form>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl px-6 py-12">
        <div className="rounded-lg bg-slate-800 p-8">
          <div className="mb-8 flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-blue-600">
              <User className="h-6 w-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">
                Welcome, {session.user.name}!
              </h2>
              <p className="text-slate-400">{session.user.email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-lg border border-slate-700 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Profile Information
              </h3>
              <div className="space-y-3 text-slate-400">
                <p>
                  <span className="text-slate-300">Name:</span> {session.user.name}
                </p>
                <p>
                  <span className="text-slate-300">Email:</span>{" "}
                  {session.user.email}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-slate-700 p-6">
              <h3 className="mb-4 text-lg font-semibold text-white">
                Quick Actions
              </h3>
              <div className="space-y-2">
                <button className="w-full rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700">
                  Edit Profile
                </button>
                <button className="w-full rounded-lg bg-slate-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-600">
                  Change Password
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
