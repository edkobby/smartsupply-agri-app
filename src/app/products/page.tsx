
'use client';

import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { products, fullCategories as categories, farms } from '@/lib/data';
import { ProductCard } from '@/components/shared/ProductCard';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import Link from 'next/link';
import { LayoutGrid, List, Search } from 'lucide-react';
import type { Product } from '@/lib/types';


const PageHeader = ({ categoryName }: { categoryName?: string }) => {
    const title = categoryName ? `Products in ${categoryName}` : "All Products";
    const description = categoryName ? `Browse all products in the ${categoryName} category` : "Browse all products available in our marketplace";

    return (
        <div className="bg-primary/5 py-12 mb-12">
            <div className="container mx-auto text-center">
                <h1 className="text-4xl font-bold text-primary">{title}</h1>
                <p className="text-muted-foreground mt-2">{description}</p>
                 <div className="text-sm text-muted-foreground mt-4">
                    <Link href="/" className="hover:text-primary">Home</Link>
                    <span className="mx-2">/</span>
                    <Link href="/products" className="hover:text-primary">Products</Link>
                    {categoryName && (
                         <>
                            <span className="mx-2">/</span>
                            <span>{categoryName}</span>
                         </>
                    )}
                </div>
            </div>
        </div>
    )
}

const ProductFilters = ({
  selectedCategories,
  setSelectedCategories,
  priceRange,
  setPriceRange,
  selectedFarms,
  setSelectedFarms,
  stockStatus,
  setStockStatus
}: any) => {

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategories((prev: string[]) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };
  
  const handleFarmChange = (farmId: string) => {
    setSelectedFarms((prev: string[]) =>
      prev.includes(farmId)
        ? prev.filter((id) => id !== farmId)
        : [...prev, farmId]
    );
  };

  const handleStockChange = (status: string) => {
     setStockStatus((prev: string[]) =>
      prev.includes(status)
        ? prev.filter((s) => s !== status)
        : [...prev, status]
    );
  }

  return (
    <div className="w-full lg:w-1/4 space-y-8">
        <Accordion type="multiple" defaultValue={['categories', 'price', 'farms', 'status']} className="w-full">
            <AccordionItem value="categories">
                <AccordionTrigger className="text-lg font-semibold">Categories</AccordionTrigger>
                <AccordionContent>
                <div className="space-y-2">
                    {categories.map((category) => (
                    <div key={category.id} className="flex items-center space-x-2">
                        <Checkbox
                        id={category.id}
                        checked={selectedCategories.includes(category.id)}
                        onCheckedChange={() => handleCategoryChange(category.id)}
                        />
                        <label htmlFor={category.id} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {category.name}
                        </label>
                    </div>
                    ))}
                </div>
                </AccordionContent>
            </AccordionItem>
            <AccordionItem value="price">
                <AccordionTrigger className="text-lg font-semibold">Price</AccordionTrigger>
                <AccordionContent>
                <div className="p-2">
                    <Slider
                    defaultValue={[0, 50]}
                    max={50}
                    step={1}
                    onValueChange={setPriceRange}
                    />
                    <div className="flex justify-between text-sm text-muted-foreground mt-2">
                        <span>${priceRange[0]}</span>
                        <span>${priceRange[1]}</span>
                    </div>
                </div>
                </AccordionContent>
            </AccordionItem>
             <AccordionItem value="farms">
                <AccordionTrigger className="text-lg font-semibold">Farms</AccordionTrigger>
                <AccordionContent>
                <div className="space-y-2">
                    {farms.map((farm) => (
                    <div key={farm.id} className="flex items-center space-x-2">
                        <Checkbox
                        id={`farm-${farm.id}`}
                        checked={selectedFarms.includes(farm.name)}
                        onCheckedChange={() => handleFarmChange(farm.name)}
                        />
                        <label htmlFor={`farm-${farm.id}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                        {farm.name}
                        </label>
                    </div>
                    ))}
                </div>
                </AccordionContent>
            </AccordionItem>
             <AccordionItem value="status">
                <AccordionTrigger className="text-lg font-semibold">Availability</AccordionTrigger>
                <AccordionContent>
                    <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="in-stock" checked={stockStatus.includes('in-stock')} onCheckedChange={() => handleStockChange('in-stock')}/>
                            <label htmlFor="in-stock" className="text-sm">In Stock</label>
                        </div>
                        <div className="flex items-center space-x-2">
                             <Checkbox id="on-sale" checked={stockStatus.includes('on-sale')} onCheckedChange={() => handleStockChange('on-sale')}/>
                            <label htmlFor="on-sale" className="text-sm">On Sale</label>
                        </div>
                    </div>
                </AccordionContent>
            </AccordionItem>
        </Accordion>
    </div>
  );
};


const ProductGrid = ({ products, viewMode }: { products: Product[], viewMode: string }) => (
    <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1'}`}>
        {products.map((product) => (
            <ProductCard key={product.id} product={product} />
        ))}
    </div>
);


export default function ProductsPage() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');
  
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>(initialCategory ? [initialCategory] : []);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50]);
  const [sortBy, setSortBy] = useState('popularity');
  const [selectedFarms, setSelectedFarms] = useState<string[]>([]);
  const [stockStatus, setStockStatus] = useState<string[]>(['in-stock']);
  const [viewMode, setViewMode] = useState('grid');
  
  const categoryName = useMemo(() => {
    if (selectedCategories.length === 1) {
        return categories.find(c => c.id === selectedCategories[0])?.name
    }
    return undefined;
  }, [selectedCategories])

  const filteredAndSortedProducts = useMemo(() => {
    let filtered = products;

    if (searchTerm) {
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (selectedCategories.length > 0) {
      const categoryNames = selectedCategories.map(id => categories.find(c => c.id === id)?.name);
      filtered = filtered.filter((p) => categoryNames.includes(p.category));
    }

    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    if (selectedFarms.length > 0) {
        filtered = filtered.filter(p => selectedFarms.includes(p.vendor))
    }
    
    if (stockStatus.length > 0) {
        filtered = filtered.filter(p => {
            const isInStock = p.stock > 0;
            const isOnSale = p.tags?.includes('sale');
            if (stockStatus.includes('in-stock') && stockStatus.includes('on-sale')) {
                return isInStock || isOnSale;
            }
            if (stockStatus.includes('in-stock')) {
                return isInStock;
            }
            if (stockStatus.includes('on-sale')) {
                return isOnSale;
            }
            return true;
        })
    }


    switch (sortBy) {
      case 'popularity':
        return filtered.sort((a, b) => b.reviews - a.reviews);
      case 'price-low-high':
        return filtered.sort((a, b) => a.price - b.price);
      case 'price-high-low':
        return filtered.sort((a, b) => b.price - a.price);
      case 'newest':
         return filtered.filter(p => p.tags?.includes('new'));
      default:
        return filtered;
    }
  }, [searchTerm, selectedCategories, priceRange, sortBy, selectedFarms, stockStatus]);

  return (
    <div>
      <PageHeader categoryName={categoryName} />
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12">
            <ProductFilters 
                selectedCategories={selectedCategories}
                setSelectedCategories={setSelectedCategories}
                priceRange={priceRange}
                setPriceRange={setPriceRange}
                selectedFarms={selectedFarms}
                setSelectedFarms={setSelectedFarms}
                stockStatus={stockStatus}
                setStockStatus={setStockStatus}
            />
            <div className="w-full lg:w-3/4">
                 <div className="flex flex-col sm:flex-row justify-between items-center mb-6 p-4 border rounded-lg bg-card">
                    <div className="relative w-full sm:w-auto mb-4 sm:mb-0">
                         <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <Input
                            type="search"
                            placeholder="Search products..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="pl-10 w-full sm:w-64"
                        />
                    </div>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                             <Button variant={viewMode === 'grid' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('grid')}>
                                <LayoutGrid className="h-5 w-5"/>
                            </Button>
                             <Button variant={viewMode === 'list' ? 'secondary' : 'ghost'} size="icon" onClick={() => setViewMode('list')}>
                                <List className="h-5 w-5"/>
                            </Button>
                        </div>
                        <Select onValueChange={setSortBy} defaultValue={sortBy}>
                        <SelectTrigger className="w-[180px]">
                            <SelectValue placeholder="Sort by" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="popularity">Popularity</SelectItem>
                            <SelectItem value="newest">Newest</SelectItem>
                            <SelectItem value="price-low-high">Price: Low to High</SelectItem>
                            <SelectItem value="price-high-low">Price: High to Low</SelectItem>
                        </SelectContent>
                        </Select>
                    </div>
                </div>
                {filteredAndSortedProducts.length > 0 ? (
                    <ProductGrid products={filteredAndSortedProducts} viewMode={viewMode}/>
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
        </div>
      </div>
    </div>
  );
}

