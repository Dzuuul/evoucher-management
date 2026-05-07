import { createAsync } from "@solidjs/router";
import { Show, Suspense } from "solid-js";
import { getVouchers } from "~/server/queries";
import VoucherForm from "~/components/VoucherForm";

export function route() {
  return {
    load: () => getVouchers(),
  };
}

export default function Dashboard() {
  const vouchers = createAsync(() => getVouchers());

  return (
    <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Form Section */}
      <div class="lg:col-span-1">
        <VoucherForm />
      </div>

      {/* List Section */}
      <div class="lg:col-span-2">
        <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h2 class="text-xl font-semibold text-slate-800 mb-4">Voucher List</h2>
          <div class="overflow-x-auto">
            <table class="w-full text-left border-collapse">
              <thead>
                <tr class="border-b border-slate-200">
                  <th class="py-3 px-4 font-semibold text-slate-600">Code</th>
                  <th class="py-3 px-4 font-semibold text-slate-600">Slug</th>
                  <th class="py-3 px-4 font-semibold text-slate-600">Created At</th>
                  <th class="py-3 px-4 font-semibold text-slate-600">Link</th>
                </tr>
              </thead>
              <tbody>
                <Suspense fallback={<tr><td colSpan={4} class="text-center py-8 text-slate-500">Loading vouchers...</td></tr>}>
                  <Show when={vouchers() && vouchers()!.length > 0} fallback={
                    <tr><td colSpan={4} class="text-center py-8 text-slate-500">No vouchers found. Create one to get started!</td></tr>
                  }>
                    {vouchers()!.map((v: any) => (
                      <tr class="border-b border-slate-100 hover:bg-slate-50 transition-colors">
                        <td class="py-3 px-4 font-mono text-sm text-slate-800">{v.voucher_code}</td>
                        <td class="py-3 px-4 text-slate-600">{v.slug}</td>
                        <td class="py-3 px-4 text-slate-500 text-sm">
                          {new Date(v.created_at).toLocaleDateString()}
                        </td>
                        <td class="py-3 px-4">
                          <a href={`/voucher/${v.slug}`} target="_blank" class="text-blue-600 hover:text-blue-800 text-sm font-medium">
                            View Barcode
                          </a>
                        </td>
                      </tr>
                    ))}
                  </Show>
                </Suspense>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
