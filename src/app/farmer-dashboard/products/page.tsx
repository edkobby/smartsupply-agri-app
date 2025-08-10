
"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MoreHorizontal, PlusCircle, FileUp, ListFilter, Edit, Trash2, Eye } from "lucide-react";
import { products } from "@/lib/data";
import type { Product } from "@/lib/types";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";


const ProductForm = ({ product, onSave }: { product?: Product | null, onSave: (data: any) => void }) => {
    const { toast } = useToast();
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        onSave(data);
        toast({
            title: product ? "Product Updated" : "Product Created",
            description: `${data.name} has been successfully saved.`,
        });
    }
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Product Name</Label>
                <Input id="name" name="name" defaultValue={product?.name} placeholder="e.g. Organic Strawberries"/>
            </div>
            <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" name="description" defaultValue={product?.description} placeholder="Describe the product..."/>
            </div>
             <div className="grid grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="price">Price (₵)</Label>
                    <Input id="price" name="price" type="number" step="0.01" defaultValue={product?.price} placeholder="e.g. 8.50"/>
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="stock">Stock Quantity</Label>
                    <Input id="stock" name="stock" type="number" defaultValue={product?.stock} placeholder="e.g. 50"/>
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Select name="category" defaultValue={product?.category}>
                    <SelectTrigger id="category">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Fruits">Fruits</SelectItem>
                        <SelectItem value="Vegetables">Vegetables</SelectItem>
                        <SelectItem value="Dairy & Eggs">Dairy & Eggs</SelectItem>
                        <SelectItem value="Bakery">Bakery</SelectItem>
                    </SelectContent>
                </Select>
            </div>
             <div className="space-y-2">
                <Label>Product Image</Label>
                <div className="flex items-center gap-4">
                    {product?.images[0] && <Image src={product.images[0]} alt={product.name} width={64} height={64} className="rounded-md object-cover"/>}
                    <Input id="image" name="image" type="file" className="flex-1"/>
                </div>
            </div>
            <DialogFooter>
                <Button type="submit" variant="accent">Save Product</Button>
            </DialogFooter>
        </form>
    )
}

const AddEditProductDialog = ({ product, children }: { product?: Product | null, children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = React.useState(false);
    const handleSave = (data: any) => {
        console.log("Saving product:", data);
        // In a real app, you would handle creating/updating the product here
        setIsOpen(false);
    }
    return (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>{children}</DialogTrigger>
            <DialogContent className="sm:max-w-[480px]">
                <DialogHeader>
                    <DialogTitle>{product ? 'Edit Product' : 'Add New Product'}</DialogTitle>
                    <DialogDescription>{product ? 'Update the details for this product.' : 'Fill in the details to add a new product to your store.'}</DialogDescription>
                </DialogHeader>
                <ProductForm product={product} onSave={handleSave} />
            </DialogContent>
        </Dialog>
    )
}

const DeleteProductDialog = ({ product, children }: { product: Product, children: React.ReactNode }) => {
    const { toast } = useToast();
    const handleDelete = () => {
        console.log("Deleting product:", product.id);
        toast({
            title: "Product Deleted",
            description: `${product.name} has been removed.`,
            variant: "destructive",
        })
    }
    return (
        <AlertDialog>
            <AlertDialogTrigger asChild>{children}</AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                        This action cannot be undone. This will permanently delete the product "{product.name}".
                    </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    );
}


export default function FarmerProductsPage() {
  // Simulating products for a specific farmer. In a real app, this would be fetched.
  const farmerProducts = products.filter(p => p.vendor === 'Green Valley Organics' || p.vendor === 'Sunshine Farms');

  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-3xl font-bold text-primary">My Products</h1>
                <p className="text-muted-foreground">Manage your product listings and inventory.</p>
            </div>
            <div className="flex items-center gap-2">
                 <Button variant="outline" size="sm" className="h-8 gap-1">
                    <FileUp className="h-3.5 w-3.5" />
                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                      Export
                    </span>
                  </Button>
                  <AddEditProductDialog>
                    <Button size="sm" className="h-8 gap-1">
                        <PlusCircle className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Add Product
                        </span>
                    </Button>
                 </AddEditProductDialog>
            </div>
        </div>
        <Card>
            <CardContent>
            <Tabs defaultValue="all">
                <div className="flex items-center py-4">
                    <TabsList>
                        <TabsTrigger value="all">All</TabsTrigger>
                        <TabsTrigger value="active">Active</TabsTrigger>
                        <TabsTrigger value="draft">Draft</TabsTrigger>
                        <TabsTrigger value="out-of-stock">Out of Stock</TabsTrigger>
                    </TabsList>
                    <div className="ml-auto flex items-center gap-2">
                        <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                            <Button variant="outline" size="sm" className="h-8 gap-1">
                            <ListFilter className="h-3.5 w-3.5" />
                            <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                Filter
                            </span>
                            </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                            {/* Filter items here */}
                        </DropdownMenuContent>
                        </DropdownMenu>
                    </div>
                </div>
                <TabsContent value="all">
                    <Table>
                        <TableHeader>
                        <TableRow>
                            <TableHead className="w-[80px] hidden sm:table-cell">Image</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Price</TableHead>
                            <TableHead className="text-right">Stock</TableHead>
                            <TableHead className="text-center">Actions</TableHead>
                        </TableRow>
                        </TableHeader>
                        <TableBody>
                        {farmerProducts.map((product) => (
                            <TableRow key={product.id}>
                                <TableCell className="hidden sm:table-cell">
                                    <Image
                                        src={product.images[0]}
                                        alt={product.name}
                                        width={64}
                                        height={64}
                                        className="rounded-md object-cover"
                                        data-ai-hint={product.dataAiHint}
                                    />
                                </TableCell>
                                <TableCell className="font-medium">{product.name}</TableCell>
                                <TableCell>
                                    <Badge variant={product.stock > 0 ? 'secondary' : 'destructive'}>
                                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                    </Badge>
                                </TableCell>
                                <TableCell className="text-right">₵{product.price.toFixed(2)}</TableCell>
                                <TableCell className="text-right">{product.stock}</TableCell>
                                <TableCell className="text-center">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                        <Button variant="ghost" size="icon" className="h-8 w-8">
                                            <MoreHorizontal className="h-4 w-4" />
                                            <span className="sr-only">Toggle menu</span>
                                        </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end">
                                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                            <DropdownMenuItem asChild>
                                                <Link href={`/products/${product.id}`} target="_blank">
                                                    <Eye className="mr-2 h-4 w-4"/> View Details
                                                </Link>
                                            </DropdownMenuItem>
                                            <AddEditProductDialog product={product}>
                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                                    <Edit className="mr-2 h-4 w-4"/> Edit
                                                </DropdownMenuItem>
                                            </AddEditProductDialog>
                                            <DropdownMenuSeparator />
                                            <DeleteProductDialog product={product}>
                                                <DropdownMenuItem onSelect={(e) => e.preventDefault()} className="text-destructive focus:text-destructive">
                                                    <Trash2 className="mr-2 h-4 w-4"/> Delete
                                                </DropdownMenuItem>
                                            </DeleteProductDialog>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                        </TableBody>
                    </Table>
                </TabsContent>
            </Tabs>
            </CardContent>
        </Card>
    </div>
  );
}
