import Image from "next/image";
import { siteConfig } from "@/data/site-config";

export default function AboutSales() {
    return (
        <section className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:grid-cols-[minmax(0,1fr)_320px] sm:items-center">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                        Salam kenal dari
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                        {siteConfig.salesName}
                    </h2>
                    <p className="mt-5 max-w-xl text-base leading-relaxed text-foreground/70">
                        Berpengalaman membantu pelanggan menemukan mobil listrik yang
                        tepat sesuai kebutuhan keluarga maupun pribadi — mulai dari
                        simulasi harga, perbandingan varian, sampai proses serah terima
                        unit.
                    </p>

                    <div className="mt-8 grid grid-cols-3 gap-6 max-w-md">
                        <Stat value="500+" label="Unit Terjual" />
                        <Stat value="4.9/5" label="Rating Pelanggan" />
                        <Stat value="24/7" label="Siap Konsultasi" />
                    </div>
                </div>

                <div className="relative mx-auto aspect-[4/5] w-full max-w-[280px] overflow-hidden rounded-2xl bg-accent/5">
                    <Image
                        src={siteConfig.profilePhoto}
                        alt={siteConfig.salesName}
                        fill
                        className="object-cover"
                    />
                </div>
            </div>
        </section>
    );
}

function Stat({ value, label }: { value: string; label: string }) {
    return (
        <div>
            <p className="font-mono text-2xl font-medium text-accent">{value}</p>
            <p className="mt-1 text-xs text-foreground/60">{label}</p>
        </div>
    );
}