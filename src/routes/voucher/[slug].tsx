import { createAsync } from "@solidjs/router";
import { Show, Suspense } from "solid-js";
import { getVoucherBySlug } from "~/server/queries";
import PremiumVoucher from "~/components/PremiumVoucher";

export function route(props: { params: { slug: string } }) {
  return {
    load: () => getVoucherBySlug(props.params.slug),
  };
}

export default function VoucherPage(props: { params: { slug: string } }) {
  const voucher = createAsync(() => getVoucherBySlug(props.params.slug));

  return (
    <Suspense fallback={<div class="min-h-screen flex items-center justify-center bg-slate-50">Loading...</div>}>
      <Show when={voucher()} fallback={
        <div class="min-h-screen flex items-center justify-center bg-slate-50">
          <div class="text-center">
            <h1 class="text-4xl font-bold text-slate-800 mb-4">404</h1>
            <p class="text-slate-600">Voucher not found</p>
          </div>
        </div>
      }>
        <PremiumVoucher 
          voucher_code={voucher()!.voucher_code} 
        />
      </Show>
    </Suspense>
  );
}
