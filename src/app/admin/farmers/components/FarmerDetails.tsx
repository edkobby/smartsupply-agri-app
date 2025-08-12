
"use client";

import type { Farm, Product } from "@/lib/types";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Package, DollarSign, Star } from "lucide-react";
import { products } from "@/lib/data"; // Using mock products for now

// Mock products for this specific farm
const farmProducts = products.filter(p => p.vendor === 'Green Valley Organics' || p.vendor === 'Sunshine Farms').slice(0, 5);

interface FarmerDetailsProps {
    farm: Farm;
}

const StatCard = ({ icon: Icon, label, value }: { icon: React.ElementType, label: string, value: string | number }) => (
    <div className="flex items-center gap-4 rounded-lg bg-gray-100 p-4 dark:bg-gray-800">
        <div className="bg-primary/10 p-3 rounded-full">
            <Icon className="h-6 w-6 text-primary"/>
        </div>
        <div>
            <p className="text-sm text-muted-foreground">{label}</p>
            <p className="text-lg font-bold text-primary">{value}</p>
        </div>
    </div>
)

export function FarmerDetails({ farm }: FarmerDetailsProps) {
    return (
        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-4">
            <div className="relative h-40 w-full rounded-lg overflow-hidden">
                 <Image src={farm.coverImage || 'https://placehold.co/800x400.png'} alt={`${farm.name} cover image`} fill className="object-cover" />
            </div>

            <div className="flex flex-col sm:flex-row items-start gap-6 -mt-16 ml-6 z-10 relative">
                <div className="h-24 w-24 rounded-full border-4 border-background bg-white p-2">
                    <Image src={farm.logo} alt={farm.name} width={96} height={96} className="object-contain" data-ai-hint={farm.dataAiHint}/>
                </div>
                <div className="flex-grow pt-16 sm:pt-0">
                    <div className="flex items-center gap-4">
                        <h2 className="text-2xl font-bold text-primary">{farm.name}</h2>
                         <Badge variant={farm.status === 'Active' ? 'secondary' : 'default'}>{farm.status}</Badge>
                    </div>
                     <p className="text-muted-foreground">{farm.email}</p>
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <StatCard icon={Package} label="Products Listed" value={farm.productsCount}/>
                <StatCard icon={DollarSign} label="Total Sales" value={`₵${farm.totalSales.toFixed(2)}`}/>
                <StatCard icon={Star} label="Average Rating" value={`${farm.rating} (${farm.reviews} reviews)`}/>
            </div>
            
            <Card>
                <CardHeader>
                    <CardTitle>Top Products</CardTitle>
                </CardHeader>
                <CardContent>
                    <ScrollArea className="h-[250px]">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Product</TableHead>
                                    <TableHead>Price</TableHead>
                                    <TableHead className="text-right">Stock</TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {farmProducts.map(product => (
                                    <TableRow key={product.id}>
                                        <TableCell>
                                            <div className="flex items-center gap-4">
                                                <Image src={product.images[0]} alt={product.name} width={40} height={40} className="rounded-md object-cover"/>
                                                <span className="font-medium">{product.name}</span>
                                            </div>
                                        </TableCell>
                                        <TableCell>₵{product.price.toFixed(2)}</TableCell>
                                        <TableCell className="text-right">{product.stock}</TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </ScrollArea>
                </CardContent>
            </Card>
        </div>
    )
}
