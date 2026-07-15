// ============================================================
// SITE CONFIG — Edit SEMUA konten dynamic di sini.
// Nomor WA, nama sales, foto, alamat, social links, promo.
// Jangan hardcode data ini di komponen manapun.
// ============================================================

export const siteConfig = {
    // Identitas sales & dealer
    salesName: "Nama Sales",
    dealerName: "BYD Tangerang Selatan",
    tagline: "Dealer Resmi BYD terpercaya untuk kebutuhan mobilitas listrik Anda.",

    // Kontak
    whatsappNumber: "628000000000", // format: 62 + nomor tanpa 0 di depan, tanpa spasi/strip
    phoneDisplay: "0800-0000-0000",
    email: "email@example.com",

    // Foto
    profilePhoto: "/images/profile-placeholder.jpeg",

    // Alamat & map
    address: "Jl. Contoh Alamat No. 1, Kota, Provinsi",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.7024252859615!2d106.785686!3d-6.1705849!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f65badea49df%3A0x68da541c964457f9!2sGriya%20Hikari!5e0!3m2!1sen!2sid!4v1784128015492!5m2!1sen!2sid",
    
    // Social media
    socials: {
        instagram: "",
        tiktok: "",
        facebook: "",
    },

    // Promo section
    promo: {
        active: true,
        title: "Promo Spesial Bulan Ini",
        description: "Info promo terbaru — hubungi sales untuk detail lengkap.",
        image: "/images/promo-placeholder.jpg",
    },

    // Value proposition (section "Kenapa Beli di Sini")
    whyUs: [
        { title: "Ready 24/7", description: "Konsultasi kapan saja, chat langsung direspons." },
        { title: "Harga & Promo Terbaik", description: "Info harga, diskon, dan program terbaru selalu update." },
        { title: "Home Service", description: "Test drive dan konsultasi bisa langsung ke rumah Anda." },
    ],
};

// Helper: generate link WhatsApp dengan pesan custom per produk/section
export function getWhatsAppLink(message: string): string {
    const encoded = encodeURIComponent(message);
    return `https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}&text=${encoded}`;
}