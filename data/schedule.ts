/**
 * Group-trip departures by month, copied from $month_schedules in index.php.
 * The homepage shows the current month plus the next five.
 */
export type MonthKey =
  | "jan" | "feb" | "mar" | "apr" | "may" | "jun"
  | "jul" | "aug" | "sep" | "oct" | "nov" | "dec";

export const monthOrder: MonthKey[] = [
  "jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec",
];

export const monthNames: Record<MonthKey, string> = {
  jan: "January", feb: "February", mar: "March", apr: "April",
  may: "May", jun: "June", jul: "July", aug: "August",
  sep: "September", oct: "October", nov: "November", dec: "December",
};

export type Departure = { tripId: string; dates: string };

export const schedule: Record<MonthKey, Departure[]> = {
  jan: [
    { tripId: "srilanka", dates: "Jan 14, 28" },
    { tripId: "andaman", dates: "Jan 14, 21" },
    { tripId: "thailand", dates: "Jan 10, 24" },
    { tripId: "kerala", dates: "Jan 14, 27" },
    { tripId: "kerala-grand-circuit", dates: "Jan 09, 16" },
    { tripId: "kedarkantha", dates: "Jan 15, 29" },
    { tripId: "chikmagalur", dates: "Jan 14, 18" },
  ],
  feb: [
    { tripId: "srilanka", dates: "Feb 14, 28" },
    { tripId: "andaman", dates: "Feb 14, 21" },
    { tripId: "thailand", dates: "Feb 10, 24" },
    { tripId: "kerala", dates: "Feb 07, 21" },
    { tripId: "kedarkantha", dates: "Feb 07, 21" },
    { tripId: "chikmagalur", dates: "Feb 12, 16" },
  ],
  mar: [
    { tripId: "tawang", dates: "Mar 14, 20" },
    { tripId: "meghalaya", dates: "Mar 21" },
    { tripId: "varkala", dates: "Mar 13, 27" },
    { tripId: "andaman", dates: "Mar 21, 28" },
    { tripId: "munnar", dates: "Mar 20" },
    { tripId: "ooty", dates: "Mar 06" },
    { tripId: "kerala", dates: "Mar 07, 21" },
    { tripId: "chikmagalur", dates: "Mar 26, 30" },
  ],
  apr: [
    { tripId: "tawang", dates: "Apr 03, 25" },
    { tripId: "andaman", dates: "Apr 03, 18" },
    { tripId: "munnar", dates: "Apr 14" },
    { tripId: "ooty", dates: "Apr 25" },
    { tripId: "kodaikanal", dates: "Apr 11, 25" },
  ],
  may: [
    { tripId: "leh-ladakh", dates: "May 09, 16, 23, 30" },
    { tripId: "tawang", dates: "May 01, 06" },
    { tripId: "ooty", dates: "May 01, 15, 29" },
    { tripId: "kodaikanal", dates: "May 15, 30" },
  ],
  jun: [
    { tripId: "leh-ladakh", dates: "Jun 06, 13, 20, 27" },
    { tripId: "tawang", dates: "Jun 20, 26" },
    { tripId: "spiti", dates: "Jun 05, 27" },
    { tripId: "valley", dates: "Jun 27" },
    { tripId: "ooty", dates: "Jun 12, 26" },
    { tripId: "kodaikanal", dates: "Jun 13, 27" },
  ],
  jul: [
    { tripId: "leh-ladakh", dates: "Jul 04, 11, 18, 25" },
    { tripId: "valley", dates: "Jul 04, 11, 18, 25" },
    { tripId: "spiti", dates: "Jul 11, 25" },
    { tripId: "ooty", dates: "Jul 11, 25" },
    { tripId: "kodaikanal", dates: "Jul 12, 26" },
  ],
  aug: [
    { tripId: "leh-ladakh", dates: "Aug 01, 08, 15, 22, 29" },
    { tripId: "valley", dates: "Aug 01, 08, 15, 22, 29" },
    { tripId: "meghalaya", dates: "Aug 15, 22" },
    { tripId: "spiti", dates: "Aug 14, 22" },
    { tripId: "ooty", dates: "Aug 15, 29" },
    { tripId: "kodaikanal", dates: "Aug 08, 22" },
    { tripId: "srilanka", dates: "Aug 17" },
    { tripId: "andaman", dates: "Aug 15, 22" },
  ],
  sep: [
    { tripId: "leh-ladakh", dates: "Sep 05, 12, 19, 26" },
    { tripId: "valley", dates: "Sep 05" },
    { tripId: "kerala-grand-circuit", dates: "Sep 05, 12, 26" },
    { tripId: "ooty", dates: "Sep 05, 19" },
    { tripId: "spiti", dates: "Sep 05, 19" },
    { tripId: "meghalaya", dates: "Sep 05, 12, 19, 26" },
    { tripId: "kodaikanal", dates: "Sep 12, 26" },
    { tripId: "srilanka", dates: "Sep 06" },
    { tripId: "andaman", dates: "Sep 12, 26" },
    { tripId: "kerala", dates: "Sep 06, 20" },
    { tripId: "chikmagalur", dates: "Sep 06, 20" },
  ],
  oct: [
    { tripId: "ooty", dates: "Oct 10, 24" },
    { tripId: "kodaikanal", dates: "Oct 01, 15, 29" },
    { tripId: "meghalaya", dates: "Oct 02, 10, 17, 24, 31" },
    { tripId: "kerala-grand-circuit", dates: "Oct 03, 17, 24" },
    { tripId: "srilanka", dates: "Oct 10, 24" },
    { tripId: "andaman", dates: "Oct 14, 28" },
    { tripId: "kerala", dates: "Oct 07, 21" },
    { tripId: "chikmagalur", dates: "Oct 06, 20" },
  ],
  nov: [
    { tripId: "meghalaya", dates: "Nov 07, 14, 21, 28" },
    { tripId: "srilanka", dates: "Nov 07, 21" },
    { tripId: "kerala-grand-circuit", dates: "Nov 07, 21" },
    { tripId: "andaman", dates: "Nov 14, 28" },
    { tripId: "thailand", dates: "Nov 10, 24" },
    { tripId: "kerala", dates: "Nov 07, 21" },
    { tripId: "chikmagalur", dates: "Nov 14, 28" },
  ],
  dec: [
    { tripId: "meghalaya", dates: "Dec 05, 12" },
    { tripId: "srilanka", dates: "Dec 14, 28" },
    { tripId: "kerala-grand-circuit", dates: "Dec 05, 12, 20, 26" },
    { tripId: "andaman", dates: "Dec 14, 28" },
    { tripId: "thailand", dates: "Dec 10, 24" },
    { tripId: "kerala", dates: "Dec 07, 21" },
    { tripId: "kedarkantha", dates: "Dec 15, 29" },
    { tripId: "chikmagalur", dates: "Dec 21, 27" },
  ],
};

/** Current month (India time) plus the next `count - 1` months. */
export function upcomingMonths(todayIso: string, count = 6): MonthKey[] {
  const monthIndex =
    Number(
      new Intl.DateTimeFormat("en-IN", { month: "numeric", timeZone: "Asia/Kolkata" }).format(
        new Date(todayIso),
      ),
    ) - 1;
  return Array.from({ length: count }, (_, i) => monthOrder[(monthIndex + i) % 12]);
}

/** The Christmas & New Year block shows from 15 Nov to 10 Jan. */
export function isFestiveSeason(todayIso: string): boolean {
  const parts = new Intl.DateTimeFormat("en-IN", {
    month: "numeric",
    day: "numeric",
    timeZone: "Asia/Kolkata",
  }).formatToParts(new Date(todayIso));
  const m = Number(parts.find((p) => p.type === "month")?.value);
  const d = Number(parts.find((p) => p.type === "day")?.value);
  return (m === 11 && d >= 15) || m === 12 || (m === 1 && d <= 10);
}
