import { useSubmission, useAction } from "@solidjs/router";
import { Show, createSignal } from "solid-js";
import { createVoucherAction } from "~/server/actions";

export default function VoucherForm() {
  const creating = useSubmission(createVoucherAction);
  const createVoucher = useAction(createVoucherAction);
  const [successMsg, setSuccessMsg] = createSignal("");

  const handleSubmit = async (e: Event) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    const result = await createVoucher(formData);
    if (result && result.success) {
      setSuccessMsg("Voucher created successfully!");
      (e.target as HTMLFormElement).reset();
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  };

  return (
    <div class="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
      <h2 class="text-xl font-semibold text-slate-800 mb-4">Create New Voucher</h2>
      <form onSubmit={handleSubmit} class="space-y-4">
        <div>
          <label for="voucher_code" class="block text-sm font-medium text-slate-700 mb-1">
            Voucher Code
          </label>
          <input
            id="voucher_code"
            name="voucher_code"
            type="text"
            required
            class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="e.g. SUMMER2024"
          />
        </div>
        <div>
          <label for="slug" class="block text-sm font-medium text-slate-700 mb-1">
            URL Slug
          </label>
          <input
            id="slug"
            name="slug"
            type="text"
            required
            class="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
            placeholder="e.g. summer-promo"
          />
        </div>
        <button
          type="submit"
          disabled={creating.pending}
          class="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors disabled:opacity-50"
        >
          {creating.pending ? "Creating..." : "Create Voucher"}
        </button>

        <Show when={creating.result} keyed>
          {(res) => (
            <Show when={res.error}>
              <div class="p-3 bg-red-50 text-red-700 rounded-lg text-sm">
                {res.error}
              </div>
            </Show>
          )}
        </Show>
        <Show when={successMsg()}>
          <div class="p-3 bg-green-50 text-green-700 rounded-lg text-sm">
            {successMsg()}
          </div>
        </Show>
      </form>
    </div>
  );
}
