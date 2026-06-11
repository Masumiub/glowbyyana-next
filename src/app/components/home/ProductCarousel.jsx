"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ProductCarousel = () => {
    const items = [
        {
            id: 1,
            href: "/products/arencia-retinal-booster-shot-30ml",
            image: "/images/productsImages/arencia-retinal.jpg",
            alt: "Arencia Retinal Booster Shot",
        },
        {
            id: 2,
            href: "/products/loreal-professionnel-inforcer-shampoo-300ml",
            image: "/images/productsImages/Loreal_Inforcer.jpeg",
            alt: "L'Oreal Professional Inforcer Shampoo",
        },
        {
            id: 3,
            href: "/products/cosrx-advanced-snail-92-all-in-one-cream-100g",
            image: "/images/productsImages/Cosrx_Snail92.png",
            alt: "COSRX Advanced Snail 92 All-in-One Cream",
        },
        {
            id: 4,
            href: "/products/cerave-sa-smoothing-cream",
            image: "/images/productsImages/CeraVe_SA.png",
            alt: "CeraVe SA Smoothing Cream",
        },
        {
            id: 5,
            href: "/products/cosrx-salicylic-acid-daily-gentle-cleanser-150-ml",
            image: "/images/productsImages/Cosrx_Salicylic.jpeg",
            alt: "COSRX Salicylic Acid Daily Gentle Cleanser",
        },
        {
            id: 6,
            href: "/products/cosrx-low-ph-good-morning-gel-cleanser-50-ml",
            image: "/images/productsImages/Corsx_lowPH.png",
            alt: "COSRX Low pH Good Morning Gel Cleanser 50 ML",
        },
        {
            id: 7,
            href: "/products/carenel-anti-melasma-cream-50ml",
            image: "/images/productsImages/carenel_antiMelasma.jpeg",
            alt: "Carenel Anti Melasma Cream",
        },
        {
            id: 8,
            href: "/products/medicube-glutathione-glow-serum-30g",
            image: "/images/productsImages/medicube.jpg",
            alt: "Medicube Glutathione Glow Serum",
        },
        {
            id: 9,
            href: "/products/neutrogena-retinol-vitamin-c-dark-spot-corrector-29ml",
            image: "/images/productsImages/neutrogene-retinol.webp",
            alt: "Neutrogena Retinol Vitamin C Dark Spot Corrector",
        },
    ];

    const settings = {
        dots: true,
        infinite: true,
        slidesToShow: 3,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
        pauseOnHover: true,
        arrows: true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 2,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    return (
        <section className="w-full py-8">
            <div className="container mx-auto px-4">
                <Slider {...settings}>
                    {items.map((item) => (
                        <div key={item.id} className="px-2">
                            <div className="relative h-[400px] w-full overflow-hidden rounded-xl shadow-sm">
                                <Link href={item.href} className="block h-full w-full">
                                    <Image
                                        src={item.image}
                                        alt={item.alt}
                                        fill
                                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                                        className="object-cover"
                                        priority={item.id <= 3}
                                    />
                                </Link>
                            </div>
                        </div>
                    ))}
                </Slider>
                <style jsx global>{`
                    .slick-prev:before,
                    .slick-next:before {
                        color: gray !important;
                        opacity: 1 !important;
                    }
                    .slick-prev,
                    .slick-next {
                        z-index: 10;
                    }
                `}</style>
            </div>
        </section>
    );
};

export default ProductCarousel;
