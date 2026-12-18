import { cacheLife } from "next/cache";

/**
 * "Now", cached for an hour. Month tabs, the festive season switch and the
 * copyright year read this, so the page can stay prerendered.
 */
export async function getToday(): Promise<string> {
  "use cache";
  cacheLife("hours");
  return new Date().toISOString();
}
