export type Product = {
    id: string;
    name: string;
    startingPrice: string;
    description: string;
    image: string;
    featured?: boolean;
    benefits?: string[];
};

export const products: Product[] = [
    {
        id: "seal",
        name: "BYD Seal",
        startingPrice: "630.500.000",
        description:
            "Sedan listrik dengan desain aerodinamis dan performa berkendara yang halus.",
        image: "/images/products/seal.jpg",
        featured: true,
        benefits: ["Jarak tempuh 580–650 km / Baterai 82,56 kWh"],
    },
    {
        id: "atto1",
        name: "BYD Atto 1",
        startingPrice: "199.000.000",
        description:
            "City car listrik dengan harga paling terjangkau di lineup BYD, pas buat yang baru mulai beralih ke EV.",
        image: "/images/products/atto1.jpg",
        featured: false,
        benefits: ["Jarak tempuh 300–380 km / Baterai 30,08–38,88 kWh"],
    },
    {
        id: "atto3",
        name: "BYD Atto 3",
        startingPrice: "415.000.000",
        description:
            "SUV listrik kompak dengan tampilan sporty — varian terbaru Advance+ baru saja diluncurkan.",
        image: "/images/products/atto3.jpg",
        featured: true,
        benefits: ["Jarak tempuh 410 km / Baterai 49,92 kWh", "Varian terbaru"],
    },
    {
        id: "denza-d9",
        name: "Denza D9",
        startingPrice: "935.000.000",
        description:
            "MPV listrik premium dengan kabin luas dan desain mewah, cocok untuk perjalanan keluarga jarak jauh.",
        image: "/images/products/denza-d9.jpg",
        featured: true,
        benefits: ["Jarak tempuh 600 km / Baterai 103 kWh"],
    },
    {
        id: "sealion-7",
        name: "BYD Sealion 7",
        startingPrice: "620.500.000",
        description:
            "SUV coupe listrik dengan desain sporty dan performa tangguh untuk berbagai medan.",
        image: "/images/products/sealion-7.jpg",
        featured: false,
        benefits: ["Jarak tempuh 542–567 km / Baterai 82,56 kWh"],
    },
    {
        id: "m6",
        name: "BYD M6",
        startingPrice: "383.000.000",
        description:
            "MPV listrik keluarga dengan pilihan konfigurasi 6 atau 7 seater.",
        image: "/images/products/m6.jpg",
        featured: false,
        benefits: ["Jarak tempuh 420–530 km / Baterai 55,4–71,8 kWh"],
    },
    {
        id: "m6-dm",
        name: "BYD M6 DM",
        startingPrice: "298.000.000",
        description:
            "MPV hybrid dengan efisiensi bahan bakar tinggi, tersedia varian Classic dan Cross.",
        image: "/images/products/m6-dm.jpg",
        featured: false,
        benefits: ["Efisiensi 1200 km / 65 KL (kombinasi listrik & bensin)"],
    },
    {
        id: "dolphin",
        name: "BYD Dolphin",
        startingPrice: "360.500.000",
        description:
            "Hatchback listrik lincah, cocok untuk mobilitas harian di perkotaan.",
        image: "/images/products/dolphin.jpg",
        featured: false,
        benefits: ["Jarak tempuh 410–490 km / Baterai 44,9–60,48 kWh"],
    },
];