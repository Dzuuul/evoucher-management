import { action } from "@solidjs/router";
import { db } from "./db";
import { login as setLoginSession } from "./auth";
import bcrypt from "bcryptjs";

export const loginAction = action(async (formData: FormData) => {
  "use server";
  const username = formData.get("username") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { error: "Username and password are required" };
  }

  const user = await db.user.findUnique({ where: { username } });
  if (!user) {
    return { error: "Invalid credentials" };
  }

  const isValid = await bcrypt.compare(password, user.password);
  if (!isValid) {
    return { error: "Invalid credentials" };
  }

  await setLoginSession(user.id);
  return { success: true };
}, "login");

export const createVoucherAction = action(async (formData: FormData) => {
  "use server";
  const voucher_code = formData.get("voucher_code") as string;
  const slug = formData.get("slug") as string;

  if (!voucher_code || !slug) {
    return { error: "Voucher code and slug are required" };
  }

  try {
    const newVoucher = await db.voucher.create({
      data: {
        voucher_code,
        slug,
      },
    });
    return { success: true, voucher: newVoucher };
  } catch (error: any) {
    if (error.code === 'P2002') {
      return { error: "Slug must be unique" };
    }
    return { error: "Failed to create voucher" };
  }
}, "create-voucher");
