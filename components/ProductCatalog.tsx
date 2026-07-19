import Image from "next/image";
import { products } from "@/data/products";
import { siteConfig, getWhatsAppLink } from "@/data/site-config";
import { SectionHeading } from "./FeaturedProducts";

export default function ProductCatalog() {
    return (
        <section className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading eyebrow="Katalog" title="Semua Produk" />

                <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {products.map((product) => (
                        <div
                            key={product.id}
                            className="group rounded-2xl border border-line bg-surface p-5 transition-shadow hover:shadow-lg"
                        >
                            <div className="relative aspect-[4/3] overflow-hidden rounded-xl p-4">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill
                                    className="object-contain transition-transform group-hover:scale-105"
                                />
                            </div>

                            <h3 className="mt-4 font-display text-lg font-bold">
                                {product.name}
                            </h3>
                            <p className="mt-1 font-mono text-sm text-brass">
                                IDR {product.startingPrice}
                            </p>
                            <p className="mt-2 text-sm text-foreground/60 line-clamp-2">
                                {product.description}
                            </p>

                            <a
                                href={getWhatsAppLink(
                                    `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD ${product.name}.`
                                )}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-accent px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:bg-accent hover:text-white"
                            >
                                Order Now
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}