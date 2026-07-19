import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function Hero() {
    const waLink = getWhatsAppLink(
        `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD.`
    );

    return (
        <section className="relative flex min-h-[75vh] items-center overflow-hidden pt-24 pb-16 sm:min-h-[90vh] sm:pt-20 sm:pb-0">
            <div
                className="absolute inset-0 bg-cover"
                style={{
                    backgroundImage: "url('/images/products/denza-d09.jpg')",
                    backgroundPosition: "center 30%",
                }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/85 via-navy/55 to-navy/25" />

            <div className="relative mx-auto max-w-4xl px-6 text-center text-white">
                <p className="font-medium text-[11px] uppercase tracking-[0.12em] text-accent sm:text-sm sm:tracking-[0.25em]">
                    Selamat Datang di Website Resmi
                </p>
                <h1 className="mt-4 font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                    {siteConfig.dealerName}
                </h1>
                <p className="mx-auto mt-5 max-w-2xl text-sm text-white/85 sm:mt-6 sm:text-base">
                    {siteConfig.tagline}
                </p>
                <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy px-7 py-3 text-sm font-medium text-white transition-all hover:-translate-y-0.5 hover:shadow-xl sm:mt-8 sm:px-8 sm:py-3.5 sm:text-base"
                >
                    Chat dengan {siteConfig.salesName}
                </a>
            </div>
        </section>
    );
}