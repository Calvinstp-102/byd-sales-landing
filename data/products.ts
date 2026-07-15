// ============================================================
// PRODUCTS — List mobil yang ditampilkan di landing page.
// Tinggal tambah/hapus/edit object di array ini.
// ============================================================

export type Product = {
    id: string;
    name: string;
    startingPrice: string; // sudah diformat, misal "630.500.000"
    description: string;
    image: string;
    featured?: boolean; // true = tampil di section "Featured Products"
    benefits?: string[];
};

export const products: Product[] = [
    {
        id: "seal",
        name: "BYD Seal",
        startingPrice: "630.500.000",
        description: "Sedan listrik dengan desain 'estetika laut' — proporsi bodi elegan dan performa berkendara yang halus.",
        image: "/images/products/seal-placeholder.png",
        featured: true,
        benefits: ["Gratis servis 4 tahun / 60.000 km"],
    },
    {
        id: "atto3",
        name: "BYD Atto 3",
        startingPrice: "415.000.000",
        description: "SUV listrik kompak dengan tampilan sporty, tersedia beberapa pilihan warna trim.",
        image: "/images/products/atto3-placeholder.png",
        featured: true,
        benefits: ["Gratis servis 4 tahun / 60.000 km"],
    },
    {
        id: "dolphin",
        name: "BYD Dolphin",
        startingPrice: "360.500.000",
        description: "Hatchback listrik lincah, cocok untuk mobilitas harian di perkotaan.",
        image: "/images/products/dolphin-placeholder.png",
        featured: false,
        benefits: ["Ready stock semua varian"],
    },
];