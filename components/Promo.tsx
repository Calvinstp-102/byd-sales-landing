import Image from "next/image";
import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function Promo() {
    if (!siteConfig.promo.active) return null;

    return (
        <section className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto max-w-6xl px-6">
                <div className="grid overflow-hidden rounded-2xl bg-accent sm:grid-cols-2">
                    <div className="flex flex-col justify-center p-10 sm:p-14">
                        <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/70">
                            Promo
                        </p>
                        <h2 className="mt-3 font-display text-2xl font-bold text-white sm:text-3xl">
                            {siteConfig.promo.title}
                        </h2>
                        <p className="mt-4 text-white/80">{siteConfig.promo.description}</p>
                        <a
                            href={getWhatsAppLink(
                                `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar promo BYD.`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-6 inline-flex w-fit items-center gap-2 rounded-full bg-white px-6 py-3 font-medium text-accent transition-transform hover:scale-105"
                        >
                            Learn More
                        </a>
                    </div>
                    <div className="relative min-h-[240px]">
                        <Image
                            src={siteConfig.promo.image}
                            alt={siteConfig.promo.title}
                            fill
                            className="object-cover"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}