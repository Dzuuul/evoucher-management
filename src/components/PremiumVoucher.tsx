import { createEffect, createSignal, onMount, Show } from "solid-js";
import JsBarcode from "jsbarcode";

interface PremiumVoucherProps {
  voucher_code: string;
  expiry_date?: string;
  amount?: string;
}

export default function PremiumVoucher(props: PremiumVoucherProps) {
  let barcodeSvg: SVGSVGElement | undefined;
  const [logoError, setLogoError] = createSignal(false);

  const sources = [
    'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8d/Chatime_logo.svg/512px-Chatime_logo.svg.png',
    'https://upload.wikimedia.org/wikipedia/en/thumb/8/8d/Chatime_logo.svg/512px-Chatime_logo.svg.png',
  ];

  createEffect(() => {
    if (barcodeSvg && props.voucher_code) {
      try {
        JsBarcode(barcodeSvg, props.voucher_code, {
          format: "CODE128",
          width: 2,
          height: 72,
          displayValue: false,
          margin: 0,
          background: "#ffffff",
          lineColor: "#000000",
        });
      } catch (e) {
        console.error("Barcode generation failed", e);
      }
    }
  });

  return (
    <div class="font-['Montserrat'] flex flex-col items-center gap-4 p-5 bg-[#f0f0f0] min-h-screen">
      <div class="voucher bg-white w-[380px] rounded-sm overflow-hidden shadow-[0_2px_12px_rgba(0,0,0,0.12)]">
        {/* Header */}
        <div class="text-center pt-6 px-5 pb-2.5">
          <h1 class="text-[22px] font-[800] text-[#111]">Term and Condition</h1>
          <p class="text-[11px] color-[#888] mt-[3px] tracking-[0.5px] uppercase">T&C VOUCHER KLG GIFT VOUCHER</p>
        </div>

        {/* Logo */}
        <div class="flex justify-center py-4.5 px-0 pb-3.5">
          <Show 
            when={!logoError()} 
            fallback={
              <div class="w-40 h-40 bg-[#6B3FA0] rounded-full flex flex-col items-center justify-center">
                <span class="text-white text-[32px] font-[800] leading-none">Cha</span>
                <span class="text-white text-[28px] italic font-serif leading-none">time</span>
              </div>
            }
          >
            <img 
              src={sources[0]} 
              alt="Chatime Logo" 
              class="w-40 h-40 object-contain rounded-full"
              onError={() => setLogoError(true)}
            />
          </Show>
        </div>

        {/* Info */}
        <div class="flex justify-center gap-[60px] pt-2.5 px-5 pb-4 text-center">
          <div class="info-item">
            <label class="block text-[11px] font-[700] text-[#222]">EXP. Date</label>
            <span class="block text-[15px] font-[800] text-[#111] mt-[2px]">{props.expiry_date || "23-Sep-2026"}</span>
          </div>
          <div class="info-item">
            <label class="block text-[11px] font-[700] text-[#222]">AMOUNT</label>
            <span class="block text-[15px] font-[800] text-[#111] mt-[2px]">{props.amount || "Rp 30,000"}</span>
          </div>
        </div>

        {/* Barcode */}
        <div class="text-center px-5 pt-0 pb-1.5">
          <div class="text-[12px] font-[700] text-[#111] tracking-[1px] mb-2">SCAN TO USE</div>
          <div class="flex justify-center mb-1 overflow-hidden">
            <svg ref={barcodeSvg!} class="max-w-[340px]"></svg>
          </div>
          <div class="text-[12px] font-[600] text-[#111] tracking-[2px] mb-3 font-mono">
            {props.voucher_code}
          </div>
        </div>

        {/* T&C */}
        <div class="bg-[#e8e8e8] pt-3.5 px-4 pb-4.5">
          <div class="text-[12px] font-[800] text-[#111] text-center tracking-[0.5px] mb-1.5 uppercase">TERMS & CONDITION</div>
          <div class="text-[11px] font-[700] text-[#111] mb-2 uppercase">T&C VOUCHER KLG GIFT VOUCHER</div>
          <div class="text-[11px] text-[#222] leading-[1.65] space-y-1">
            <p>1. KLG Gift Voucher berlaku setiap hari termasuk weekend dan hari libur nasional</p>
            <p>2. KLG Gift Voucher dapat digunakan di seluruh offline store retail Kawan Lama Group, diantaranya : AZKO, Informa, Toys Kingdom, Pet Kingdom, Selma, Ataru, Eye Soul, THYS, dan Pendopo.</p>
            <p>3. KLG Gift Voucher dapat digunakan di seluruh F&B Kawan Lama Group mulai dari Chatime, Chatime Atealier, CUPBOP, Gindaco, Go! Go! CURRY - Genki no Minamoto.</p>
            <p>4. KLG Gift Voucher berlaku tanpa minimum transaksi</p>
            <p>5. KLG Gift Voucher dapat digabungkan dengan voucher lainnya dalam 1 (satu) transaksi pembelian yang sama.</p>
          </div>
        </div>

        {/* Footer */}
        <div class="bg-[#4a4a4a] py-3 px-4 flex items-center justify-between">
          <span class="text-[#ccc] text-[18px]">⊟</span>
          <span class="text-[13px] text-[#eee] font-[500]">klgvoucher.klgsys.com</span>
          <span class="text-[#ccc] text-[16px] cursor-pointer">↺</span>
        </div>
      </div>
    </div>
  );
}
