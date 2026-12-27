import { cookies } from "next/headers";
import type { Locale } from "@/lib/types";

export const LANG_COOKIE = "lang";

export async function getLang(): Promise<Locale> {
  const value = (await cookies()).get(LANG_COOKIE)?.value;
  return value === "en" ? "en" : "id";
}
