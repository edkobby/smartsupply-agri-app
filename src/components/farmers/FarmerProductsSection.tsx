
'use client';

import React, { useState, useMemo } from 'react';
import type { Product } from '@/lib/types';
import { ProductCard } from '@/components/shared/ProductCard';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface FarmerProductsSectionProps {
    products: Product[];
    farmName: string;
}

export function FarmerProductsSection({ products, farmName }: FarmerProductsSectionProps) {
    const [categoryFilter, setCategoryFilter] = useState('all');
    const [sortBy, setSortBy] = useState('popularity');

    const categories = useMemo(() => ['all', ...Array.from(new Set(products.map(p => p.category)))], [products]);

    const filteredAndSortedProducts = useMemo(() => {
        let filtered = products;

        if (categoryFilter !== 'all') {
            filtered = filtered.filter(p => p.category === categoryFilter);
        }

        switch (sortBy) {
            case 'popularity':
                return filtered.sort((a, b) => b.reviews - a.reviews);
            case 'price-low-high':
                return filtered.sort((a, b) => a.price - b.price);
            case 'price-high-low':
                return filtered.sort((a, b) => b.price - a.price);
            default:
                return filtered;
        }
    }, [products, categoryFilter, sortBy]);


    return (
        <section className="py-16 sm:py-24 bg-background">
            <div className="container mx-auto px-4">
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold text-primary">Products from {farmName}</h2>
                    <p className="mt-2 text-lg text-muted-foreground">Browse the fresh selection of produce available from our farm.</p>
                </div>

                <div className="mb-8 p-4 border rounded-lg bg-card flex flex-col sm:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4">
                         <span className="font-semibold">Filter by:</span>
                        <Select onValueChange={setCategoryFilter} defaultValue={categoryFilter}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="All Categories" />
                            </SelectTrigger>
                            <SelectContent>
                                {categories.map(cat => (
                                <SelectItem key={cat} value={cat}>{cat === 'all' ? 'All Categories' : cat}</SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="font-semibold">Sort by:</span>
                        <Select onValueChange={setSortBy} defaultValue={sortBy}>
                            <SelectTrigger className="w-[180px]">
                                <SelectValue placeholder="Sort by" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="popularity">Popularity</SelectItem>
                                <SelectItem value="price-low-high">Price: Low to High</SelectItem>
                                <SelectItem value="price-high-low">Price: High to Low</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                {filteredAndSortedProducts.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {filteredAndSortedProducts.map((product) => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-16">
                        <h3 className="text-2xl font-semibold text-primary">No Products Found</h3>
                        <p className="mt-2 text-muted-foreground">Try adjusting your filters.</p>
                    </div>
                )}
                 <div className="mt-12 flex justify-center">
                    <Button variant="outline">Load More</Button>
                </div>
            </div>
        </section>
    );
}

