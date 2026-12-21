import { WhatsAppIcon } from "@/components/icons";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";

/** Outline pill that opens a WhatsApp chat, for the navy footer CTA. */
export function WhatsAppButton({ className }: { className?: string }) {
  return (
    <a
      href={site.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3 text-sm font-medium text-white transition hover:border-[#25d366] hover:bg-[#25d366]/10",
        className,
      )}
    >
      <WhatsAppIcon className="h-4 w-4 text-[#25d366]" />
      Chat on WhatsApp
    </a>
  );
}
