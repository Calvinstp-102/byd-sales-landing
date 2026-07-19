import Image from "next/image";
import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function AboutSales() {
    return (
        <section className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:grid-cols-2 sm:items-center">
                <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-lg bg-surface shadow-sm">
                    <Image
                        src={siteConfig.profilePhoto}
                        alt={siteConfig.salesName}
                        fill
                        className="object-cover"
                    />
                </div>

                <div>
                    <p className="font-medium uppercase tracking-[0.25em] text-accent">
                        Dealer Terbaik Anda
                    </p>
                    <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight">
                        {siteConfig.dealerName} adalah Pilihan Terbaik
                    </h2>

                    <p className="mt-6 leading-relaxed text-foreground/70">
                        Dealer resmi BYD siap melayani pembelian mobil baru dengan brand
                        terbaik dari China. Kami mengutamakan layanan 3S (Sales, Service,
                        dan Sparepart) untuk memberikan kenyamanan dan kepuasan terbaik.
                    </p>

                    <p className="mt-4 leading-relaxed text-foreground/70">
                        Bayangkan Anda tidak perlu lagi jauh datang ke dealer mobil hanya
                        untuk bertanya diskon, harga terbaik, atau rencana test drive —
                        konsultasi langsung dengan {siteConfig.salesName}, kapan saja.
                    </p>

                    <div className="mt-6 flex items-center gap-1 text-accent">
                        {"★★★★★".split("").map((star, i) => (
                            <span key={i}>{star}</span>
                        ))}
                    </div>

                    <a
                        href={getWhatsAppLink(
                            `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD.`
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-8 inline-flex items-center gap-2 rounded-full border border-navy px-7 py-3 font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                    >
                        Lihat Daftar Harga
                    </a>
                </div>
            </div>
        </section>
    );
}