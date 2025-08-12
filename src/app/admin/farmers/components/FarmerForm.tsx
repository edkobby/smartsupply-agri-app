
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
    Select, 
    SelectContent, 
    SelectItem, 
    SelectTrigger, 
    SelectValue 
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import type { Farm } from "@/lib/types";
import { DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import Image from "next/image";

interface FarmerFormProps {
    farm?: Farm | null;
    onSuccess?: () => void;
}

export function FarmerForm({ farm, onSuccess }: FarmerFormProps) {
    const { toast } = useToast();
    const [logoUrl, setLogoUrl] = useState(farm?.logo || 'https://placehold.co/100x100.png');
    const [coverUrl, setCoverUrl] = useState(farm?.coverImage || 'https://placehold.co/800x400.png');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const farmName = formData.get('name') as string;
        toast({
            title: farm ? "Farmer Updated" : "Farmer Created",
            description: `${farmName}'s profile has been successfully saved.`,
        });
        if (onSuccess) {
            onSuccess();
        }
    }

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<string>>) => {
        if (e.target.files && e.target.files[0]) {
            setter(URL.createObjectURL(e.target.files[0]));
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 pt-4 max-h-[70vh] overflow-y-auto pr-4">
             <div className="space-y-2">
                <Label>Cover Image</Label>
                <div className="relative h-48 w-full rounded-lg overflow-hidden border">
                    <Image src={coverUrl} alt="Cover Preview" fill className="object-cover" />
                </div>
                <Input 
                    id="coverImage" 
                    name="coverImage"
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleImageChange(e, setCoverUrl)}
                    className="file:text-primary file:font-semibold"
                />
            </div>
            
            <div className="flex items-end gap-6">
                <div className="space-y-2">
                    <Label>Logo</Label>
                    <div className="relative h-24 w-24 rounded-lg overflow-hidden border bg-white">
                        <Image src={logoUrl} alt="Logo Preview" fill className="object-contain p-2" />
                    </div>
                </div>
                <div className="flex-1 space-y-2">
                    <Input 
                        id="logo" 
                        name="logo"
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageChange(e, setLogoUrl)}
                        className="file:text-primary file:font-semibold"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Farm Name</Label>
                    <Input id="name" name="name" defaultValue={farm?.name} placeholder="e.g. Green Valley Organics" required />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="management">Management Type</Label>
                    <Select name="management" defaultValue={farm?.management}>
                        <SelectTrigger id="management">
                            <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Self-managed">Self-managed</SelectItem>
                            <SelectItem value="SmartSupply-managed">SmartSupply-managed</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="contactName">Primary Contact Name</Label>
                <Input id="contactName" name="contactName" defaultValue={farm?.contactName} placeholder="e.g. Ama Odame" required />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                 <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" defaultValue={farm?.email} placeholder="e.g. contact@greenvalley.com" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" defaultValue={farm?.phone} placeholder="e.g. 024 123 4567" />
                </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="location">Location / Address</Label>
                <Input id="location" name="location" defaultValue={farm?.location} placeholder="e.g. 123 Farm Rd, Greenwood" />
            </div>

            <div className="space-y-2">
                <Label htmlFor="description">Storefront Description</Label>
                <Textarea id="description" name="description" defaultValue={farm?.description} placeholder="A short description of the farm for their storefront page..." />
            </div>

             <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select name="status" defaultValue={farm?.status || 'Pending'}>
                    <SelectTrigger id="status">
                        <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="Pending">Pending Approval</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                </Select>
            </div>

             <DialogFooter className="pt-4 sticky bottom-0 bg-background py-4">
                <Button type="submit" variant="accent">{farm ? "Save Changes" : "Create Farmer"}</Button>
            </DialogFooter>
        </form>
    );
}
