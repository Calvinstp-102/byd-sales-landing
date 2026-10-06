export const siteConfig = {
    salesName: "Marvel Yang",
    dealerName: "BYD Bipo Yos Sudarso",
    tagline: "Dealer Resmi BYD terpercaya untuk kebutuhan mobilitas listrik Anda di Kelapa Gading, Sunter, dan Tanjung Priok.",

    whatsappNumber: "6281545559169",
    phoneDisplay: "0815-4555-9169",
    email: "", // belum ada dari klien, dikosongin dulu — lihat catatan di bawah

    profilePhoto: "/images/profile-placeholder.jpeg",
    pricelistImage: "/images/pricelist-marvel-yang-06102026.jpeg", // gambar daftar harga dari Marvel

    serviceAreas: [
        "Kelapa Gading",
        "Sunter",
        "Tanjung Priok",
        "Jabodetabek",
    ],

    address: "RT.3/RW.11, Sunter Jaya, Tanjung Priok, Jakarta Utara 14360",
    mapEmbedUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.8091317497533!2d106.8846875!3d-6.156312499999999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f500663e589d%3A0x24596b74bb13be2a!2sBYD%20BIPO%20YOS%20SUDARSO!5e0!3m2!1sen!2sid!4v1784450855399!5m2!1sen!2sid", // isi manual: cari "BYD Bipo Yos Sudarso" di Google Maps, ambil embed link-nya

    socials: {
        instagram: "https://instagram.com/bydshowroom_jakarta",
        tiktok: "",
        facebook: "",
    },

    promo: {
        active: false, // gak ada promo spesifik di flyer, section ini otomatis sembunyi
        title: "",
        description: "",
        image: "",
    },

    whyUs: [
        {
            title: "Dealer Resmi BYD",
            description: "Bagian dari jaringan BIPO Otomotif, garansi resmi untuk setiap unit.",
        },
        {
            title: "Garansi Baterai 8 Tahun",
            description: "Garansi baterai & motor hingga 8 tahun atau 160.000 km, tergantung model.",
        },
        {
            title: "Konsultasi Langsung",
            description: "Chat langsung dengan Marvel Yang — simulasi harga real-time & fast response.",
        },
    ],
};

export function getWhatsAppLink(message: string): string {
    const encoded = encodeURIComponent(message);
    return `https://api.whatsapp.com/send?phone=${siteConfig.whatsappNumber}&text=${encoded}`;
}