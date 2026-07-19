"use client";

import { siteConfig } from "@/data/site-config";

export default function FloatingCTA() {
    return (
        <a
            href={`https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg transition-transform hover:scale-110 sm:hidden"
            aria-label="Chat WhatsApp"
        >
            WA
        </a>
    );
}