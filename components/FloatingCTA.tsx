import { siteConfig } from "@/data/site-config";

export default function FloatingCTA() {
    return (
        <a
            href={`https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat WhatsApp"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-navy text-white shadow-lg transition-transform hover:scale-110 sm:hidden"
        >
            <WhatsAppIcon className="h-7 w-7" />
        </a>
    );
}

function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 32 32" fill="currentColor" className={className}>
            <path d="M16.004 3C9.076 3 3.44 8.64 3.44 15.573c0 2.31.62 4.474 1.7 6.34L3 29l7.28-2.1a12.5 12.5 0 0 0 5.72 1.407h.004c6.928 0 12.564-5.64 12.564-12.574C28.568 8.8 22.932 3 16.004 3Zm0 22.83a10.4 10.4 0 0 1-5.31-1.454l-.38-.226-3.94 1.14 1.07-3.85-.25-.398a10.35 10.35 0 0 1-1.6-5.51c0-5.75 4.68-10.43 10.42-10.43 5.75 0 10.42 4.68 10.42 10.43 0 5.75-4.67 10.43-10.42 10.43Zm5.72-7.81c-.31-.156-1.84-.907-2.13-1.01-.286-.104-.494-.156-.702.156-.208.312-.806 1.01-.988 1.218-.182.208-.364.234-.674.078-.31-.156-1.31-.483-2.494-1.54-.922-.822-1.545-1.837-1.727-2.148-.182-.312-.02-.48.137-.636.14-.14.312-.364.468-.546.156-.182.208-.312.312-.52.104-.208.052-.39-.026-.546-.078-.156-.702-1.69-.962-2.316-.253-.607-.51-.525-.702-.535l-.598-.01c-.208 0-.546.078-.832.39-.286.312-1.09 1.066-1.09 2.6s1.116 3.017 1.272 3.225c.156.208 2.194 3.35 5.317 4.696.743.32 1.323.512 1.775.656.746.238 1.425.204 1.963.124.6-.09 1.84-.752 2.1-1.478.26-.727.26-1.35.182-1.48-.078-.13-.286-.208-.598-.364Z" />
        </svg>
    );
}