import { siteConfig } from "@/data/site-config";
import { SectionHeading } from "./FeaturedProducts";

export default function WhyUs() {
    return (
        <section className="border-t border-line bg-surface py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading eyebrow="Alasan" title={`Kenapa Beli sama ${siteConfig.salesName}?`} />

                <div className="mt-12 grid gap-8 sm:grid-cols-3">
                    {siteConfig.whyUs.map((item, index) => (
                        <div key={item.title} className="relative pl-6">
                            <span className="absolute left-0 top-1 font-mono text-xs text-accent">
                                {String(index + 1).padStart(2, "0")}
                            </span>
                            <h3 className="font-display text-lg font-bold">{item.title}</h3>
                            <p className="mt-2 text-sm text-foreground/60">
                                {item.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}