import { siteConfig } from "@/data/site-config";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-line/80 bg-background/90 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <span className="font-display text-xl font-semibold tracking-tight">
                    {siteConfig.dealerName}
                </span>
                <nav className="flex items-center gap-8 text-sm font-medium tracking-wide">
                    <a href="#produk" className="hidden sm:inline hover:text-accent transition-colors">
                        PRODUK
                    </a>
                    <a href="#kontak" className="hidden sm:inline hover:text-accent transition-colors">
                        KONTAK
                    </a>
                    <a
                        href={`https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-navy px-5 py-2 text-white transition-all hover:-translate-y-0.5"
                    >
                        Chat WhatsApp
                    </a>
                </nav>
            </div>
        </header>
    );
}