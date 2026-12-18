import { IconBackpack, IconCalendarEvent, IconMessageCircle, IconTent, IconTicket, IconUsersGroup } from "@tabler/icons-react";
import { nav } from "@/data/site";

/** Links, notes and icons shared by the full-screen menu and the footer. */
export const items = [...nav.primary, ...nav.secondary].map((l) => ({ name: l.label, link: l.href }));

// The short line beside each link.
export const notes: Record<string, string> = {
  "Upcoming trips": "Dates open for booking",
  "Backpacking trips": "Kerala, Ladakh, Andaman and more",
  "Short break trips": "Ooty, Pondicherry, Chikmagalur",
  Community: "Stories from Roamers",
  Contact: "Call, WhatsApp or email",
  "Book now": "Enquire for your dates",
};

// The icon beside each link.
export const icons: Record<string, typeof IconBackpack> = {
  "Upcoming trips": IconCalendarEvent,
  "Backpacking trips": IconBackpack,
  "Short break trips": IconTent,
  Community: IconUsersGroup,
  Contact: IconMessageCircle,
  "Book now": IconTicket,
};
