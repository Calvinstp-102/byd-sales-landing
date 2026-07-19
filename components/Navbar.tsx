import { siteConfig } from "@/data/site-config";

export default function Navbar() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-line/80 bg-background/90 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                <span className="font-display text-lg font-bold tracking-tight">
                    {siteConfig.dealerName}
                </span>
                <nav className="flex items-center gap-6 text-sm font-medium">
                    <a href="#produk" className="hidden sm:inline hover:text-accent transition-colors">
                        Produk
                    </a>
                    <a href="#kontak" className="hidden sm:inline hover:text-accent transition-colors">
                        Kontak
                    </a>
                    <a
                        href={`https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-accent px-4 py-2 text-white shadow-lg shadow-accent/20 hover:shadow-xl transition-transform hover:-translate-y-0.5"
                    >
                        Chat WhatsApp
                    </a>
                </nav>
            </div>
        </header >
    );
}