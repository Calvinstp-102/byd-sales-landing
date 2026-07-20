"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { testimonials } from "@/data/testimonials";
import { SectionHeading } from "./FeaturedProducts";

export default function Testimonials() {
    const [page, setPage] = useState(0);
    const [pageSize, setPageSize] = useState(2);

    useEffect(() => {
        const updatePageSize = () => {
            setPageSize(window.innerWidth < 640 ? 1 : 2);
            setPage(0);
        };
        updatePageSize();
        window.addEventListener("resize", updatePageSize);
        return () => window.removeEventListener("resize", updatePageSize);
    }, []);

    const totalPages = Math.ceil(testimonials.length / pageSize);

    const goTo = (index: number) => {
        setPage(((index % totalPages) + totalPages) % totalPages);
    };

    useEffect(() => {
        const timeout = setTimeout(() => goTo(page + 1), 10000);
        return () => clearTimeout(timeout);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [page, totalPages]);

    const current = testimonials.slice(
        page * pageSize,
        page * pageSize + pageSize
    );

    return (
        <section className="border-t border-line bg-surface py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <SectionHeading eyebrow="Testimoni" title="Kata Pelanggan Kami" />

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
                        className="grid gap-6 px-0 sm:grid-cols-2 sm:px-14 [animation:fade-slide-in_0.4s_ease-out]"
                    >
                        {current.map((t) => (
                            <div
                                key={t.id}
                                className="overflow-hidden rounded-2xl bg-navy text-white"
                            >
                                <div className="p-6">
                                    <div className="flex items-start justify-between">
                                        <div>
                                            <div className="flex gap-1 text-accent">
                                                {"★★★★★".split("").map((star, i) => (
                                                    <span key={i}>{star}</span>
                                                ))}
                                            </div>
                                            <p className="mt-2 font-display text-2xl font-semibold">
                                                Happy Delivery
                                            </p>
                                            <p className="text-sm text-white/60">
                                                dari {t.customerName}
                                            </p>
                                        </div>

                                        {t.badgePhoto && (
                                            <div className="relative h-14 w-14 flex-none overflow-hidden rounded-full ring-2 ring-white/20">
                                                <Image
                                                    src={t.badgePhoto}
                                                    alt={t.customerName}
                                                    fill
                                                    className="object-cover"
                                                />
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="relative aspect-[4/3]">
                                    <Image
                                        src={t.photo}
                                        alt={`Serah terima ${t.customerName}`}
                                        fill
                                        className="object-cover"
                                    />
                                </div>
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

                {/* Panah manual khusus mobile */}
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