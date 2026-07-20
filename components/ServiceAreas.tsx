import { siteConfig } from "@/data/site-config";

export default function ServiceAreas() {
    return (
        <section className="border-t border-line py-16 sm:py-20">
            <div className="mx-auto max-w-6xl px-6 text-center">
                <p className="font-medium uppercase tracking-[0.25em] text-accent">
                    Area Layanan
                </p>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-tight sm:text-3xl">
                    Melayani Pembelian & Test Drive di
                </h2>

                <div className="mt-6 flex flex-wrap justify-center gap-3">
                    {siteConfig.serviceAreas.map((area) => (
                        <span
                            key={area}
                            className="rounded-full border border-line bg-surface px-5 py-2 text-sm font-medium text-foreground/80"
                        >
                            {area}
                        </span>
                    ))}
                </div>

                <p className="mx-auto mt-6 max-w-xl text-sm text-foreground/60">
                    {siteConfig.salesName} siap datang langsung ke lokasi Anda untuk
                    konsultasi maupun test drive, di area Kelapa Gading, Sunter,
                    Tanjung Priok, dan sekitarnya.
                </p>
            </div>
        </section>
    );
}