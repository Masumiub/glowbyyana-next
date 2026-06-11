'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { categories } from '@/app/lib/utils/categories';
import { skinConcerns } from '@/app/lib/utils/skinConcerns';
import { skinTypes } from '@/app/lib/utils/skinTypes';

const concernMap = {
    'acne-pimples-treatment': ['Cleanser', 'Serum', 'Soothing Gel', 'Exfoliator'],
    'large-pores-scars-solution': ['Toner', 'Serum', 'Essence', 'Mask'],
    'brightening-lightening-whitening': ['Toner', 'Serum', 'Essence', 'Sunscreen'],
    'redness-rashes-solution': ['Soothing Gel', 'Mask'],
    'anti-aging-wrinkle-care': ['Serum', 'Eye Care', 'Essence', 'Sunscreen'],
    'dark-spot-pigmentation-melasma': ['Serum', 'Exfoliator', 'Sunscreen'],
    'oil-sebum-control': ['Toner', 'Serum', 'Mask', 'Exfoliator'],
    'spot-blemish-treatment': ['Serum', 'Soothing Gel'],
    'sun-burn-damage-control': ['Soothing Gel', 'Essence', 'Mask'],
    'dark-circles-treatment': ['Eye Care', 'Serum'],
    'dryness-dehydration-solution': ['Toner', 'Essence', 'Serum'],
    'blackheads-whiteheads-care': ['Toner', 'Exfoliator', 'Mask'],
};

const skinTypeMap = {
    'dry-skin': ['Essence', 'Moisturizer', 'Toner'],
    'oily-skin': ['Toner', 'Soothing Gel', 'Moisturizer'],
    'sensitive-skin': ['Soothing Gel', 'Moisturizer'],
    'combination-skin': ['Essence', 'Moisturizer', 'Toner'],
    'normal-skin': ['Essence', 'Moisturizer', 'Toner'],
    'damaged-skin': ['Essence', 'Soothing Gel', 'Moisturizer'],
};

const routineOrder = [
    'Cleanser',
    'Exfoliator',
    'Toner',
    'Mask',
    'Essence',
    'Serum',
    'Eye Care',
    'Moisturizer',
    'Soothing Gel',
    'Sunscreen',
];

const normalizeCategoryName = (name) => {
    return name
        .toLowerCase()
        .replace(/\(.*\)/g, '')
        .replace(/[^a-z0-9\s-]/g, '')
        .trim();
};

const categoryLookup = categories.reduce((acc, category) => {
    acc[category.name.toLowerCase()] = category;
    acc[category.slug.toLowerCase()] = category;
    acc[category.id.toLowerCase()] = category;
    return acc;
}, {});

const categorySynonyms = {
    moisturizer: 'moisturiser',
    moisturiser: 'moisturiser',
    'eye care': 'eye-care',
    'soothing gel': 'soothing-gel',
    cleanser: 'cleansers-and-face-washes',
    serum: 'serum-ampoule',
    toner: 'toner',
    essence: 'essence',
    sunscreen: 'sunscreen',
    mask: 'mask',
    exfoliator: 'exfoliator',
};

function findCategoryByName(name) {
    const normalized = normalizeCategoryName(name);
    if (categoryLookup[normalized]) {
        return categoryLookup[normalized];
    }

    const synonym = categorySynonyms[normalized];
    if (synonym && categoryLookup[synonym]) {
        return categoryLookup[synonym];
    }

    return categories.find((item) => {
        const itemName = item.name.toLowerCase();
        const itemSlug = item.slug.toLowerCase();
        return itemName.includes(normalized) || itemSlug.includes(normalized);
    });
}

function getRecommendations(skinTypeSlug, skinConcernSlug) {
    const categoriesSet = new Set(['Cleanser', 'Sunscreen']);

    if (concernMap[skinConcernSlug]) {
        concernMap[skinConcernSlug].forEach((item) => categoriesSet.add(item));
    }

    if (skinTypeMap[skinTypeSlug]) {
        skinTypeMap[skinTypeSlug].forEach((item) => categoriesSet.add(item));
    }

    if (!categoriesSet.has('Moisturizer') && !categoriesSet.has('Soothing Gel')) {
        categoriesSet.add('Moisturizer');
    }

    return routineOrder
        .filter((categoryName) => categoriesSet.has(categoryName))
        .map((categoryName) => {
            const category = findCategoryByName(categoryName);
            return {
                label: categoryName,
                slug: category?.slug || null,
                description: category?.description || '',
            };
        });
}

export default function ProductRecommendation() {
    const [selectedSkinType, setSelectedSkinType] = useState(skinTypes[0]?.slug || 'normal-skin');
    const [selectedConcern, setSelectedConcern] = useState(skinConcerns[0]?.slug || 'acne-pimples-treatment');
    const [showRecommendations, setShowRecommendations] = useState(false);

    const recommendedCategories = useMemo(
        () => getRecommendations(selectedSkinType, selectedConcern),
        [selectedSkinType, selectedConcern]
    );

    return (
        <section className="w-full max-w-7xl mx-auto  px-4 py-8 sm:py-16">
            <div className="space-y-6">
                <div className="rounded-3xl border border-[#e6d8c1] bg-[#fffdf9] p-8 shadow-sm ">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <p className="text-sm uppercase tracking-[0.24em] text-[#9c8361]">Product Recommendation</p>
                            <h1 className="mt-3 text-3xl font-bold text-[#1f1a13] sm:text-4xl">
                                Find right products for skin type & concern
                            </h1>
                        </div>

                    </div>

                    <p className="mt-2  text-base leading-7 text-[#4e4337]">
                        Choose your skin type and the skin concern you want to address. 
                    </p>


                    <div className="grid gap-4 sm:grid-cols-2 mt-4">
                        <label className="block">
                            <span className="text-sm font-semibold text-[#2b241b]">Skin Type</span>
                            <select
                                value={selectedSkinType}
                                onChange={(event) => {
                                    setSelectedSkinType(event.target.value);
                                    setShowRecommendations(false);
                                }}
                                className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-[#2b241b] outline-none transition focus:border-[#f6dfb7] focus:ring-2 focus:ring-[#f6dfb7]"
                            >
                                {skinTypes.map((skinType) => (
                                    <option key={skinType.id} value={skinType.slug}>
                                        {skinType.name}
                                    </option>
                                ))}
                            </select>
                        </label>

                        <label className="block">
                            <span className="text-sm font-semibold text-[#2b241b]">Skin Concern</span>
                            <select
                                value={selectedConcern}
                                onChange={(event) => {
                                    setSelectedConcern(event.target.value);
                                    setShowRecommendations(false);
                                }}
                                className="mt-2 w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-[#2b241b] outline-none transition focus:border-[#f6dfb7] focus:ring-2 focus:ring-[#f6dfb7]"
                            >
                                {skinConcerns.map((concern) => (
                                    <option key={concern.id} value={concern.slug}>
                                        {concern.name}
                                    </option>
                                ))}
                            </select>
                        </label>
                    </div>

                        <div className="mt-5 flex justify-start">
                            <button
                                type="button"
                                onClick={() => setShowRecommendations(true)}
                                className="inline-flex items-center justify-center rounded-full bg-[#1f1a13] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#40382f]"
                            >
                                Search
                            </button>
                        </div>
                    </div>
                </div>

                <div className="grid gap-6 grid-cols-1 mt-5">
                    {showRecommendations ? (
                        <div className="rounded-3xl border border-[#e6d8c1] bg-white p-8 shadow-sm">
                            <div className="mb-5 flex items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm uppercase tracking-[0.24em] text-[#9c8361]">Recommendation</p>
                                    <h2 className="mt-2 text-2xl font-bold text-[#1f1a13]">Recommended Categories</h2>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                                {recommendedCategories.map((category) => (
                                    <div
                                        key={category.label}
                                        className="rounded-3xl border border-gray-200 p-6 transition hover:border-[#f6dfb7] hover:bg-[#fbf4e9]"
                                    >
                                        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                                            <div>
                                                <p className="text-lg font-semibold text-[#1f1a13]">{category.label}</p>
                                                {category.description ? (
                                                    <p className="mt-2 text-sm text-[#5d5040]">{category.description}</p>
                                                ) : (
                                                    <p className="mt-2 text-sm text-[#5d5040]">Recommended category for your routine.</p>
                                                )}
                                            </div>
                                            {category.slug ? (
                                                <Link
                                                    href={`/categories/${category.slug}`}
                                                    className="btn inline-flex items-center gap-2 rounded-full border border-[#f6dfb7] bg-[#fff6e8] px-4 py-2 text-sm font-semibold text-[#8a704f] transition hover:bg-[#f6dfb7]"
                                                >
                                                    View category
                                                </Link>
                                            ) : (
                                                <span className="inline-flex items-center rounded-full border border-gray-300 bg-gray-50 px-4 py-2 text-sm text-gray-600">
                                                    No category slug available
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-3xl border border-dashed border-gray-300 bg-white p-8 text-center text-[#5d5040] shadow-sm">
                            <p className="text-lg font-medium">Select skin type and concern, then click Search to view recommendations.</p>
                        </div>
                    )}
                </div>
            
        
        </section>
    );
}
