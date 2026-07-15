import Image from "next/image";
import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function Hero() {
    const waLink = getWhatsAppLink(
        `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD.`
    );

    return (
        <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
            <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:grid-cols-2 sm:items-center">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                        Dealer Resmi BYD
                    </p>
                    <h1 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-6xl">
                        {siteConfig.tagline}
                    </h1>

                    {/* Signature element: garis "range indicator" — motif charging/jarak
              tempuh EV, dipakai berulang sebagai pemisah section di seluruh
              halaman supaya jadi identitas visual yang konsisten. */}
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
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-white shadow-[0_0_40px_-8px_var(--accent)] transition-transform hover:scale-105"
                    >
                        Chat dengan {siteConfig.salesName}
                    </a>
                </div>

                <div className="relative mx-auto aspect-square w-full max-w-sm">
                    <div className="absolute inset-0 rounded-full bg-accent/10" />
                    <Image
                        src={siteConfig.profilePhoto}
                        alt={siteConfig.salesName}
                        fill
                        className="rounded-full object-cover"
                        priority
                    />
                </div>
            </div>
        </section>
    );
}