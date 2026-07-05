import { login } from "./actions";
import { LoginForm } from "./login-form";

export const metadata = {
  title: "Login",
  description: "Login to your portfolio",
};

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-slate-900 to-slate-800">
      <div className="w-full max-w-md">
        <div className="rounded-lg bg-slate-800 p-8 shadow-xl">
          <h1 className="mb-2 text-center text-3xl font-bold text-white">
            Welcome Back
          </h1>
          <p className="mb-8 text-center text-slate-400">
            Sign in to your portfolio
          </p>
          <LoginForm />
          <div className="mt-6 text-center text-sm text-slate-400">
            <p>
              Demo credentials:
              <br />
              Email: demo@example.com
              <br />
              Password: demo123
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
