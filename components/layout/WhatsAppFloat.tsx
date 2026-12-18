import { site } from "@/data/site";
import { WhatsAppGlyph } from "@/components/ui/Icon";

export function WhatsAppFloat() {
  return (
    <a
      href={site.whatsapp}
      aria-label="Chat with Roamers on WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-10px_rgba(12,53,66,0.6)] transition-transform hover:scale-105"
    >
      <WhatsAppGlyph size={30} />
    </a>
  );
}
