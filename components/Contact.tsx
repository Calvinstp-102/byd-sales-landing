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
                        <ContactRow label="Email" value={siteConfig.email} />
                        <ContactRow label="Alamat" value={siteConfig.address} />
                    </dl>

                    <div className="mt-8 flex gap-4">
                        {siteConfig.socials.instagram && (
                            <a href={siteConfig.socials.instagram} className="text-sm text-foreground/60 hover:text-accent">
                                Instagram
                            </a>
                        )}
                        {siteConfig.socials.tiktok && (
                            <a href={siteConfig.socials.tiktok} className="text-sm text-foreground/60 hover:text-accent">
                                TikTok
                            </a>
                        )}
                        {siteConfig.socials.facebook && (
                            <a href={siteConfig.socials.facebook} className="text-sm text-foreground/60 hover:text-accent">
                                Facebook
                            </a>
                        )}
                    </div>

                    <a
                        href={getWhatsAppLink(
                            `Halo ${siteConfig.salesName}, saya ingin tanya-tanya seputar produk BYD.`
                        )}
                        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 font-medium text-white shadow-[0_0_40px_-8px_var(--accent)] transition-transform hover:scale-105"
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