import { createEffect } from "solid-js";
import JsBarcode from "jsbarcode";

export default function BarcodeView(props: { voucher_code: string }) {
  let barcodeSvg: SVGSVGElement | undefined;

  createEffect(() => {
    if (barcodeSvg && props.voucher_code) {
      JsBarcode(barcodeSvg, props.voucher_code, {
        format: "CODE128",
        lineColor: "#0f172a",
        width: 2,
        height: 100,
        displayValue: false,
      });
    }
  });

  return (
    <div class="border-2 border-dashed border-slate-200 rounded-xl p-6 w-full flex justify-center mb-6 mt-4">
      <svg ref={barcodeSvg!} class="max-w-full h-auto"></svg>
    </div>
  );
}
