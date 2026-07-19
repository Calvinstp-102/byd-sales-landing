import Image from "next/image";
import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function Hero() {
    const waLink = getWhatsAppLink(
        `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD.`
    );

    return (
        <section className="relative overflow-hidden pt-32 pb-24 sm:pt-40 sm:pb-32">
            {/* Satu radial gradient soft, dari tengah-kanan, fade natural ke background */}
            <div
                className="pointer-events-none absolute inset-0"
                style={{
                    background:
                        "radial-gradient(circle at 75% 35%, color-mix(in srgb, var(--accent) 12%, transparent), transparent 55%)",
                }}
            />

            <div className="relative mx-auto grid max-w-6xl gap-12 px-6 sm:grid-cols-2 sm:items-center">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                        Dealer Resmi BYD
                    </p>
                    <h1 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-6xl">
                        {siteConfig.tagline}
                    </h1>

                    <div className="mt-8 flex items-center gap-3">
                        <div className="h-px flex-1 bg-line" />
                        <div className="h-px w-16 bg-accent" />
                        <div className="h-px flex-1 bg-line" />
                    </div>

                    <p className="mt-6 max-w-md text-base text-foreground/70">
                        Konsultasi langsung dengan {siteConfig.salesName} — dari pilihan
                        model, simulasi harga, sampai jadwal test drive ke rumah Anda.
                    </p>

                    <a
                        href={waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-white shadow-lg shadow-accent/20 transition-all hover:-translate-y-0.5 hover:shadow-xl"
                    >
                        Chat dengan {siteConfig.salesName}
                    </a>
                </div>

                <div className="relative mx-auto aspect-square w-full max-w-sm">
                    <div className="absolute inset-0 rounded-full bg-accent/10 blur-2xl" />
                    <Image
                        src={siteConfig.profilePhoto}
                        alt={siteConfig.salesName}
                        fill
                        className="rounded-full object-cover p-6"
                        priority
                    />

                    <div className="absolute -bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-2xl bg-surface px-6 py-3.5 shadow-xl ring-1 ring-line">
                        <p className="font-mono text-xl font-bold text-accent">50+</p>
                        <p className="text-xs leading-tight text-foreground/60">
                            Unit
                            <br />
                            Terjual
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}