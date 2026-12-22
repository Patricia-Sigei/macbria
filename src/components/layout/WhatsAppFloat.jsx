import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { waLink } from "@/lib/whatsapp";

export default function WhatsAppFloat() {
  return (
    <a
      href={waLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Micbria Ltd on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-black/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#1FBA59] hover:shadow-xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#F47736]/40 sm:bottom-7 sm:right-7"
    >
      <WhatsAppIcon className="h-6 w-6 shrink-0" />

      <span className="hidden sm:inline">Chat with us</span>
    </a>
  );
}
