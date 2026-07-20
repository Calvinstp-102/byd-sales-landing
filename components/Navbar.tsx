"use client";

import { useState } from "react";
import { siteConfig } from "@/data/site-config";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { label: "Home", href: "#" },
        { label: "Produk", href: "#produk" },
        { label: "Kontak", href: "#kontak" },
    ];

    return (
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-line/80 bg-background/90 backdrop-blur-sm">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
                <span className="font-display text-base font-semibold tracking-tight sm:text-xl">
                    {siteConfig.dealerName}
                </span>

                {/* Nav desktop */}
                <nav className="hidden items-center gap-8 text-sm font-medium tracking-wide sm:flex">
                    <a href="#" className="hover:text-accent transition-colors">
                        HOME
                    </a>
                    <a href="#produk" className="hover:text-accent transition-colors">
                        PRODUK
                    </a>
                    <a href="#kontak" className="hover:text-accent transition-colors">
                        KONTAK
                    </a>
                    <a
                        href={`https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-full bg-navy px-5 py-2 text-white transition-all hover:-translate-y-0.5"
                    >
                        Chat WhatsApp
                    </a>
                </nav>

                {/* Tombol hamburger, cuma muncul di mobile */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Buka menu"
                    className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 sm:hidden"
                >
                    <span
                        className={`h-0.5 w-6 bg-foreground transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""
                            }`}
                    />
                    <span
                        className={`h-0.5 w-6 bg-foreground transition-opacity ${isOpen ? "opacity-0" : ""
                            }`}
                    />
                    <span
                        className={`h-0.5 w-6 bg-foreground transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""
                            }`}
                    />
                </button>
            </div>

            {/* Dropdown mobile */}
            {isOpen && (
                <nav className="flex flex-col border-t border-line bg-background px-4 py-4 sm:hidden">
                    {navLinks.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            onClick={() => setIsOpen(false)}
                            className="border-b border-line py-3 text-sm font-medium tracking-wide"
                        >
                            {link.label.toUpperCase()}
                        </a>
                    ))}
                    <a
                        href={`https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setIsOpen(false)}
                        className="mt-4 inline-flex items-center justify-center rounded-full bg-navy px-5 py-2.5 text-sm text-white"
                    >
                        Chat WhatsApp
                    </a>
                </nav>
            )}
        </header>
    );
}