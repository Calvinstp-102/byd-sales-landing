import { siteConfig, getWhatsAppLink } from "@/data/site-config";

export default function TestDrive() {
    const waLink = getWhatsAppLink(
        `Halo ${siteConfig.salesName}, saya ingin jadwalkan test drive BYD.`
    );

    return (
        <section className="relative flex min-h-[70vh] items-center justify-center overflow-hidden py-24 sm:min-h-[80vh]">
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/images/products/test-drive.png')" }}
            />
            <div className="absolute inset-0 bg-navy/60" />

            <div className="relative px-6 text-center text-white">
                <h2 className="font-display text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">
                    Jadwalkan
                    <br />
                    Test Drive
                    <br />
                    Sekarang!
                </h2>

                <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex items-center rounded-none border border-white px-8 py-3.5 text-sm font-medium uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-navy"
                >
                    Buat Janji Temu
                </a>
            </div>
        </section>
    );
}