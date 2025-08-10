
"use client";

import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreVertical, Edit, Trash2 } from "lucide-react";
import { userAddresses } from '@/lib/data';
import type { Address } from '@/lib/types';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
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
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';


const AddressForm = ({ address, onSave }: { address?: Address | null, onSave: (data: any) => void }) => {
    // In a real app, this would use react-hook-form
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData.entries());
        onSave(data);
    }
    return (
        <form onSubmit={handleSubmit} className="space-y-4">
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" defaultValue={address?.name} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" defaultValue={address?.phone} />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="street">Street Address</Label>
                <Input id="street" name="street" defaultValue={address?.street} />
            </div>
             <div className="space-y-2">
                <Label htmlFor="apartment">Apartment, suite, etc. (optional)</Label>
                <Input id="apartment" name="apartment" defaultValue={address?.apartment} />
            </div>
             <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="city">Town / City</Label>
                    <Input id="city" name="city" defaultValue={address?.city} />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="state">State / Region</Label>
                    <Input id="state" name="state" defaultValue={address?.state} />
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="zip">ZIP Code</Label>
                <Input id="zip" name="zip" defaultValue={address?.zip} />
            </div>
             <div className="flex items-center space-x-2">
                <Checkbox id="isDefault" name="isDefault" defaultChecked={address?.isDefault} />
                <label
                    htmlFor="isDefault"
                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                >
                    Set as default address
                </label>
            </div>
            <DialogFooter>
                <Button type="submit" variant="accent">Save Address</Button>
            </DialogFooter>
        </form>
    )
}

const AddEditAddressDialog = ({ address, children }: { address?: Address | null, children: React.ReactNode }) => {
    const [isOpen, setIsOpen] = useState(false);
    const handleSave = (data: any) => {
        console.log("Saving address:", data);
        // Add logic to save or update address here
        setIsOpen(false);
    }

    return (
         <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                    <DialogTitle>{address ? 'Edit Address' : 'Add New Address'}</DialogTitle>
                    <DialogDescription>
                        {address ? 'Update your address details below.' : 'Enter your new address details here.'}
                    </DialogDescription>
                </DialogHeader>
                <AddressForm address={address} onSave={handleSave} />
            </DialogContent>
        </Dialog>
    )
}


const AddressCard = ({ address }: { address: Address }) => {
    return (
        <Card className="flex flex-col">
            <CardHeader className="flex flex-row justify-between items-start pb-2">
                <div>
                    <CardTitle className="text-lg">{address.name}</CardTitle>
                    {address.isDefault && <Badge variant="secondary" className="mt-1">Default</Badge>}
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                         <Button variant="ghost" size="icon" className="h-8 w-8">
                            <MoreVertical className="h-4 w-4"/>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                         <AddEditAddressDialog address={address}>
                            <DropdownMenuItem onSelect={(e) => e.preventDefault()}>
                                <Edit className="mr-2 h-4 w-4" /> Edit
                            </DropdownMenuItem>
                        </AddEditAddressDialog>
                        <DropdownMenuItem className="text-destructive focus:text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </CardHeader>
            <CardContent className="text-muted-foreground flex-grow">
                <p>{address.street}</p>
                {address.apartment && <p>{address.apartment}</p>}
                <p>{address.city}, {address.state} {address.zip}</p>
                <p>Phone: {address.phone}</p>
            </CardContent>
        </Card>
    );
};

export default function AddressesPage() {
    const [addresses, setAddresses] = useState<Address[]>(userAddresses);

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                 <div>
                    <h1 className="text-3xl font-bold text-primary">My Addresses</h1>
                    <p className="text-muted-foreground">Manage your saved shipping and billing addresses.</p>
                </div>
                <AddEditAddressDialog>
                    <Button variant="accent">
                        <PlusCircle className="mr-2 h-4 w-4"/> Add New Address
                    </Button>
                </AddEditAddressDialog>
            </div>
           
            {addresses.length > 0 ? (
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {addresses.map(address => <AddressCard key={address.id} address={address} />)}
                </div>
            ) : (
                <div className="text-center py-16 border-2 border-dashed rounded-lg">
                    <h3 className="text-xl font-semibold">No addresses saved</h3>
                    <p className="text-muted-foreground mt-2">Add a new address to get started with faster checkout.</p>
                </div>
            )}
        </div>
    )
}
