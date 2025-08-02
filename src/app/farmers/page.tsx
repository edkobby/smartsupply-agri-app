
"use client";

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { farms } from '@/lib/data';
import type { Farm } from '@/lib/types';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { FarmCard } from '@/components/farmers/FarmCard';

const PageHeader = () => {
    return (
        <div className="bg-primary/5 py-12 mb-12">
            <div className="container mx-auto text-center">
                <h1 className="text-4xl font-bold text-primary">Our Farm Partners</h1>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">Meet the dedicated farmers and producers who bring you the freshest products. We're proud to partner with local farms committed to quality and sustainability.</p>
                 <div className="text-sm text-muted-foreground mt-4">
                    <Link href="/" className="hover:text-primary">Home</Link>
                    <span className="mx-2">/</span>
                    <span className="text-primary font-semibold">Farmers</span>
                </div>
            </div>
        </div>
    )
}

export default function FarmersPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name-asc');
  
  const locations = useMemo(() => ['all', ...Array.from(new Set(farms.map(f => f.location)))], []);

  const filteredAndSortedFarms = useMemo(() => {
    let filtered = farms;

    if (searchTerm) {
      filtered = filtered.filter((f) =>
        f.name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (locationFilter !== 'all') {
      filtered = filtered.filter((f) => f.location === locationFilter);
    }
    
    switch (sortBy) {
      case 'name-asc':
        return filtered.sort((a, b) => a.name.localeCompare(b.name));
      case 'name-desc':
        return filtered.sort((a, b) => b.name.localeCompare(a.name));
      case 'rating-desc':
        return filtered.sort((a, b) => b.rating - a.rating);
      default:
        return filtered;
    }
  }, [searchTerm, locationFilter, sortBy]);

  return (
    <div>
      <PageHeader />
      <div className="container mx-auto px-4 pb-24">
        <div className="mb-8 p-4 border rounded-lg bg-card flex flex-col sm:flex-row justify-between items-center gap-4">
          <div className="relative w-full sm:w-auto">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search by farm name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-full sm:w-64"
            />
          </div>
          <div className="flex items-center gap-4">
            <Select onValueChange={setLocationFilter} defaultValue={locationFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                {locations.map(loc => (
                  <SelectItem key={loc} value={loc}>{loc === 'all' ? 'All Locations' : loc}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select onValueChange={setSortBy} defaultValue={sortBy}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name-asc">Name (A-Z)</SelectItem>
                <SelectItem value="name-desc">Name (Z-A)</SelectItem>
                <SelectItem value="rating-desc">Rating (High to Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {filteredAndSortedFarms.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredAndSortedFarms.map((farm) => (
              <FarmCard key={farm.id} farm={farm} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <h3 className="text-2xl font-semibold text-primary">No Farms Found</h3>
            <p className="mt-2 text-muted-foreground">Try adjusting your search or filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
