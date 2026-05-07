import { query } from "@solidjs/router";
import { db } from "./db";
import { getUser } from "./auth";

export const getUserQuery = query(async () => {
  "use server";
  return await getUser();
}, "user");

export const getVouchers = query(async () => {
  "use server";
  const user = await getUser();
  if (!user) {
    throw new Error("Unauthorized");
  }
  
  return await db.voucher.findMany({
    orderBy: { created_at: "desc" },
  });
}, "vouchers");

export const getVoucherBySlug = query(async (slug: string) => {
  "use server";
  return await db.voucher.findUnique({
    where: { slug },
  });
}, "voucher-by-slug");
