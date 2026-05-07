import { APIEvent } from "@solidjs/start/server";
import { logout } from "~/server/auth";

export async function POST(event: APIEvent) {
  await logout();
  return new Response(null, {
    status: 302,
    headers: { Location: "/login" },
  });
}
