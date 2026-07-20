export type Testimonial = {
    id: string;
    customerName: string;
    photo: string; // foto delivery/serah terima (landscape)
    badgePhoto?: string; // foto kecil bulat, opsional
};

export const testimonials: Testimonial[] = [
    {
        id: "t1",
        customerName: "Ibu & Rekan",
        photo: "/images/testimonials/testimoni-1.jpg",
        badgePhoto: "/images/testimonials/testimoni-1.jpg",
    },
    {
        id: "t2",
        customerName: "Bapak & Ibu",
        photo: "/images/testimonials/testimoni-2.jpeg",
        badgePhoto: "/images/testimonials/testimoni-2.jpeg",
    },
    {
        id: "t3",
        customerName: "Keluarga Pelanggan",
        photo: "/images/testimonials/testimoni-3.jpg",
        badgePhoto: "/images/testimonials/testimoni-3.jpg",
    },
    {
        id: "t4",
        customerName: "Pelanggan BYD",
        photo: "/images/testimonials/testimoni-4.jpg",
        badgePhoto: "/images/testimonials/testimoni-4.jpg",
    },
];