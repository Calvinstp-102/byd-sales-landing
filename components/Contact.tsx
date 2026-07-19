import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function Contact() {
    return (
        <section id="kontak" className="border-t border-line py-20 sm:py-28">
            <div className="mx-auto grid max-w-6xl gap-12 px-6 sm:grid-cols-2">
                <div>
                    <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
                        Kontak
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                        {siteConfig.salesName} Mudah Dihubungi
                    </h2>

                    <dl className="mt-8 space-y-4 text-sm">
                        <ContactRow label="Telepon" value={siteConfig.phoneDisplay} />
                        <ContactRow label="WhatsApp" value={siteConfig.phoneDisplay} />
                        {siteConfig.email && <ContactRow label="Email" value={siteConfig.email} />}
                        <ContactRow label="Alamat" value={siteConfig.address} />
                    </dl>

                    <div className="mt-8 flex gap-3">
                        {siteConfig.socials.instagram && (
                            <a
                                href={siteConfig.socials.instagram}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Instagram"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-foreground/60 transition-colors hover:border-accent hover:text-accent"
                            >
                                <InstagramIcon className="h-[18px] w-[18px]" />
                            </a>
                        )}
                        {siteConfig.socials.tiktok && (
                            <a
                                href={siteConfig.socials.tiktok}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="TikTok"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-foreground/60 transition-colors hover:border-accent hover:text-accent"
                            >
                                <TikTokIcon className="h-[18px] w-[18px]" />
                            </a>
                        )}
                        {siteConfig.socials.facebook && (
                            <a
                                href={siteConfig.socials.facebook}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Facebook"
                                className="flex h-11 w-11 items-center justify-center rounded-full border border-line text-foreground/60 transition-colors hover:border-accent hover:text-accent"
                            >
                                <FacebookIcon className="h-[18px] w-[18px]" />
                            </a>
                        )}
                    </div>

                    <a
                        href={getWhatsAppLink(
                            `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD.`
                        )}
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-white shadow-lg shadow-accent/20 hover:shadow-xl transition-transform hover:-translate-y-0.5"
                    >
                        Chat WhatsApp Sekarang
                    </a>
                </div>

                <div className="min-h-[300px] overflow-hidden rounded-2xl bg-accent/5">
                    {siteConfig.mapEmbedUrl ? (
                        <iframe
                            src={siteConfig.mapEmbedUrl}
                            className="h-full w-full min-h-[300px] border-0"
                            loading="lazy"
                        />
                    ) : (
                        <div className="flex h-full min-h-[300px] items-center justify-center text-sm text-foreground/40">
                            Map belum di-setup
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}

function ContactRow({ label, value }: { label: string; value: string }) {
    return (
        <div className="flex gap-4 border-b border-line pb-3">
            <dt className="w-24 shrink-0 text-foreground/50">{label}</dt>
            <dd className="font-medium">{value}</dd>
        </div>
    );
}

function InstagramIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
            <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="12" cy="12" r="4.2" stroke="currentColor" strokeWidth="1.8" />
            <circle cx="17.3" cy="6.7" r="1.1" fill="currentColor" />
        </svg>
    );
}

function TikTokIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M16.5 3c.3 1.8 1.5 3.2 3.5 3.4v3a6.7 6.7 0 0 1-3.5-1v6.8a5.2 5.2 0 1 1-4.5-5.15v3.1a2.15 2.15 0 1 0 1.5 2.05V3h3z" />
        </svg>
    );
}

function FacebookIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
            <path d="M13.5 21v-7.2h2.4l.4-2.8h-2.8V9.2c0-.8.2-1.4 1.4-1.4h1.5V5.3C15.9 5.2 15 5.1 14 5.1c-2.1 0-3.5 1.3-3.5 3.6V11H8v2.8h2.5V21h3z" />
        </svg>
    );
}