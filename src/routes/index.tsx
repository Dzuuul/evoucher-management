import { createAsync } from "@solidjs/router";
import { Show, Suspense } from "solid-js";
import { getUserQuery } from "~/server/queries";

export default function Home() {
  const user = createAsync(() => getUserQuery());

  return (
    <main class="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4">
      <div class="max-w-4xl w-full text-center space-y-8">
        <h1 class="text-6xl font-black text-slate-900 tracking-tight">
          Manage your <span class="text-blue-600">Vouchers</span> with ease.
        </h1>
        <p class="text-xl text-slate-600 max-w-2xl mx-auto">
          The ultimate platform for generating barcodes, managing voucher codes, and tracking your promotions in one place.
        </p>
        
        <div class="flex items-center justify-center gap-4 pt-4">
          <Suspense fallback={<div class="h-12 w-32 bg-slate-200 animate-pulse rounded-lg"></div>}>
            <Show when={user()} fallback={
              <a 
                href="/login" 
                class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95"
              >
                Admin Login
              </a>
            }>
              <a 
                href="/dashboard" 
                class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl transition-all shadow-lg hover:shadow-blue-500/25 active:scale-95"
              >
                Go to Dashboard
              </a>
            </Show>
          </Suspense>
          <a 
            href="https://github.com/solidjs/start" 
            target="_blank"
            class="bg-white hover:bg-slate-50 text-slate-900 font-bold py-3 px-8 rounded-xl border border-slate-200 transition-all active:scale-95"
          >
            Learn More
          </a>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16">
          <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left space-y-4">
            <div class="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center text-blue-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900">QR & Barcodes</h3>
            <p class="text-slate-500 text-sm leading-relaxed">
              Automatically generate industry-standard barcodes for every voucher code you create.
            </p>
          </div>
          
          <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left space-y-4">
            <div class="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center text-green-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900">Secure Admin</h3>
            <p class="text-slate-500 text-sm leading-relaxed">
              Protected dashboard with session-based authentication to keep your voucher data safe.
            </p>
          </div>

          <div class="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 text-left space-y-4">
            <div class="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center text-purple-600">
              <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 class="text-xl font-bold text-slate-900">Instant Slugs</h3>
            <p class="text-slate-500 text-sm leading-relaxed">
              Create SEO-friendly slugs for public voucher pages that load instantly across the globe.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
