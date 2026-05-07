import { useSubmission, redirect, useNavigate } from "@solidjs/router";
import { Show, createEffect } from "solid-js";
import { loginAction } from "~/server/actions";

export default function Login() {
  const loggingIn = useSubmission(loginAction);
  const navigate = useNavigate();

  createEffect(() => {
    if (loggingIn.result?.success) {
      navigate("/dashboard");
    }
  });

  return (
    <main class="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div class="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div class="p-8">
          <div class="mb-8 text-center">
            <h1 class="text-3xl font-bold text-slate-800">Admin Login</h1>
            <p class="text-slate-500 mt-2">Manage your vouchers securely</p>
          </div>
          <form action={loginAction} method="post" class="space-y-6">
            <div>
              <label for="username" class="block text-sm font-medium text-slate-700 mb-1">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                required
                class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="Enter username"
              />
            </div>
            <div>
              <label for="password" class="block text-sm font-medium text-slate-700 mb-1">
                Password
              </label>
              <input
                id="password"
                name="password"
                type="password"
                required
                class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn.pending}
              class="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 px-4 rounded-lg transition-colors focus:ring-4 focus:ring-blue-500/50 disabled:opacity-50"
            >
              {loggingIn.pending ? "Signing in..." : "Sign In"}
            </button>
            <Show when={loggingIn.result?.error}>
              <div class="p-3 bg-red-50 text-red-700 rounded-lg text-sm text-center font-medium">
                {loggingIn.result.error}
              </div>
            </Show>
          </form>
        </div>
      </div>
    </main>
  );
}
