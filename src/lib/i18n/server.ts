import "server-only";

import { cache } from "react";
import { cookies } from "next/headers";
import { languageCookieName, resolveLanguage } from "./config";

export const getRequestLanguage = cache(async () => {
  const cookieStore = await cookies();
  return resolveLanguage(cookieStore.get(languageCookieName)?.value);
});
