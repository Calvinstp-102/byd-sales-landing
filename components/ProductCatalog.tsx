"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { products } from "@/data/products";
import { siteConfig, getWhatsAppLink } from "@/data/site-config";
import { SectionHeading } from "./FeaturedProducts";

export default function ProductCatalog() {
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(3);

    // Deteksi lebar layar: mobile tampil 1 produk/halaman, sm ke atas 3.
    useEffect(() => {
        const updatePageSize = () => {
            setPageSize(window.innerWidth < 640 ? 1 : 3);
            setPage(0); // reset ke halaman awal biar gak nyangkut di index yang gak valid
        };
        updatePageSize();
        window.addEventListener("resize", updatePageSize);
        return () => window.removeEventListener("resize", updatePageSize);
    }, []);

    const totalPages = Math.ceil(products.length / pageSize);

    const goTo = (index: number) => {
        setPage(((index % totalPages) + totalPages) % totalPages);
    };

    useEffect(() => {
        const timeout = setTimeout(() => goTo(page + 1), 10000);
        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, totalPages]);

    const currentProducts = products.slice(
        page * pageSize,
        page * pageSize + pageSize
    );

    return (
        <section className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading eyebrow="Katalog" title="Semua Produk" />

                <div className="relative mt-12">
                    <button
                        onClick={() => goTo(page - 1)}
                        aria-label="Sebelumnya"
                        className="absolute left-0 top-1/2 z-10 hidden -translate-x-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-line bg-surface shadow-md transition-colors hover:border-navy hover:text-navy sm:flex"
                    >
                        ←
                    </button>

                    <div
                        key={page}
                        className="grid gap-6 px-0 sm:grid-cols-3 sm:px-14 [animation:fade-slide-in_0.4s_ease-out]"
                    >
                        {currentProducts.map((product) => (
                            <div
                                key={product.id}
                                className="rounded-2xl border border-line bg-surface p-5 shadow-sm"
                            >
                                <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                                    <Image
                                        src={product.image}
                                        alt={product.name}
                                        fill
                                        className="object-contain"
                                    />
                                </div>

                                <h3 className="mt-4 font-display text-lg font-semibold">
                                    {product.name}
                                </h3>
                                <p className="mt-1 text-sm font-medium text-accent">
                                    Start From IDR {product.startingPrice}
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
                                    className="mt-4 inline-flex w-full items-center justify-center rounded-full border border-navy px-4 py-2.5 text-sm font-medium text-navy transition-colors hover:bg-navy hover:text-white"
                                >
                                    Order Now
                                </a>
                            </div>
                        ))}
                    </div>

                    <button
                        onClick={() => goTo(page + 1)}
                        aria-label="Selanjutnya"
                        className="absolute right-0 top-1/2 z-10 hidden translate-x-1/2 -translate-y-1/2 h-11 w-11 items-center justify-center rounded-full border border-line bg-surface shadow-md transition-colors hover:border-navy hover:text-navy sm:flex"
                    >
                        →
                    </button>
                </div>

                {/* Panah manual khusus mobile (karena panah overlay disembunyiin di layar kecil) */}
                <div className="mt-6 flex justify-center gap-4 sm:hidden">
                    <button
                        onClick={() => goTo(page - 1)}
                        aria-label="Sebelumnya"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:border-navy hover:text-navy"
                    >
                        ←
                    </button>
                    <button
                        onClick={() => goTo(page + 1)}
                        aria-label="Selanjutnya"
                        className="flex h-10 w-10 items-center justify-center rounded-full border border-line transition-colors hover:border-navy hover:text-navy"
                    >
                        →
                    </button>
                </div>

                <div className="mt-6 flex justify-center gap-2 sm:mt-10">
                    {Array.from({ length: totalPages }).map((_, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            aria-label={`Halaman ${i + 1}`}
                            className={`h-2 w-2 rounded-full transition-colors ${i === page ? "bg-navy" : "bg-line"
                                }`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}