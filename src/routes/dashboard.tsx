import { createAsync, redirect } from "@solidjs/router";
import { Show, Suspense } from "solid-js";
import { getUserQuery } from "~/server/queries";

export function route() {
  return {
    load: () => getUserQuery(),
  };
}

export default function DashboardLayout(props: any) {
  const user = createAsync(() => getUserQuery());

  if (typeof window !== "undefined") {
    import("solid-js").then(({ createEffect }) => {
      createEffect(() => {
        if (user() === null) {
          window.location.href = "/login";
        }
      });
    });
  }

  return (
    <Suspense fallback={<div class="flex justify-center items-center h-screen">Loading...</div>}>
      <Show when={user()}>
        <div class="min-h-screen bg-slate-50">
          <nav class="bg-white border-b border-slate-200 sticky top-0 z-10">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div class="flex justify-between h-16">
                <div class="flex items-center">
                  <span class="text-xl font-bold text-blue-600">eVoucher Admin</span>
                </div>
                <div class="flex items-center">
                  <span class="text-slate-600 mr-4">Welcome, {user()?.username}</span>
                  <form action="/api/logout" method="post">
                    <button type="submit" class="text-sm text-red-600 hover:text-red-800 font-medium">Logout</button>
                  </form>
                </div>
              </div>
            </div>
          </nav>
          <main class="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
            {props.children}
          </main>
        </div>
      </Show>
    </Suspense>
  );
}
