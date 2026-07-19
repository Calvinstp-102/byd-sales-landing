import Image from "next/image";
import { products } from "@/data/products";
import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function FeaturedProducts() {
    const featured = products.filter((p) => p.featured);

    return (
        <section id="produk" className="border-t border-line bg-surface py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading eyebrow="Unggulan" title="Model Pilihan" />

                <div className="mt-12 space-y-16">
                    {featured.map((product, index) => (
                        <div
                            key={product.id}
                            className={`grid gap-10 sm:grid-cols-2 sm:items-center ${index % 2 === 1 ? "sm:[&>*:first-child]:order-2" : ""
                                }`}
                        >
                            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl p-6">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain"
                                />
                            </div>

                            <div>
                                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                                    {product.name}
                                </h3>
                                <p className="mt-2 font-mono text-lg text-brass">
                                    Start From IDR {product.startingPrice}
                                </p>
                                <p className="mt-4 max-w-md text-foreground/70">
                                    {product.description}
                                </p>

                                {product.benefits && (
                                    <ul className="mt-4 space-y-1.5">
                                        {product.benefits.map((benefit) => (
                                            <li
                                                key={benefit}
                                                className="flex items-center gap-2 text-sm text-foreground/60"
                                            >
                                                <span className="h-1 w-1 rounded-full bg-accent" />
                                                {benefit}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <a
                                    href={getWhatsAppLink(
                                        `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD ${product.name}.`
                                    )}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 font-medium text-white shadow-lg shadow-accent/20 hover:shadow-xl transition-transform hover:-translate-y-0.5"
                                >
                                    Buy Now
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export function SectionHeading({
    eyebrow,
    title,
}: {
    eyebrow: string;
    title: string;
}) {
    return (
        <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                {eyebrow}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                {title}
            </h2>
        </div>
    );
}