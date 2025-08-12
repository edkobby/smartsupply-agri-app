
"use client";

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
import type { Customer } from "@/lib/types";
import { DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useState } from "react";

interface CustomerFormProps {
    customer?: Customer | null;
    onSuccess?: () => void;
}

export function CustomerForm({ customer, onSuccess }: CustomerFormProps) {
    const { toast } = useToast();
    const [avatarUrl, setAvatarUrl] = useState(customer?.avatar || '');

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const customerName = formData.get('name') as string;
        toast({
            title: customer ? "Customer Updated" : "Customer Created",
            description: `${customerName}'s profile has been successfully saved.`,
        });
        if (onSuccess) {
            onSuccess();
        }
    }

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setAvatarUrl(URL.createObjectURL(file));
        }
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-6 pt-4">
            <div className="space-y-2 flex items-center gap-4">
                 <Avatar className="h-20 w-20">
                    <AvatarImage src={avatarUrl} alt="Avatar Preview" data-ai-hint="person avatar"/>
                    <AvatarFallback>{customer?.name?.charAt(0) || 'U'}</AvatarFallback>
                </Avatar>
                <div className="flex-1 space-y-2">
                    <Label htmlFor="avatar">Avatar</Label>
                    <Input 
                        id="avatar" 
                        name="avatar"
                        type="file"
                        accept="image/*"
                        onChange={handleAvatarChange}
                        className="file:text-primary file:font-semibold"
                    />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" defaultValue={customer?.name} placeholder="e.g. Ama Odame" required />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" defaultValue={customer?.email} placeholder="e.g. ama.o@example.com" required />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" type="tel" defaultValue={customer?.phone} placeholder="e.g. 024 123 4567" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input id="location" name="location" defaultValue={customer?.location} placeholder="e.g. Accra, Ghana" />
                </div>
            </div>

             {!customer && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="password">Password</Label>
                        <Input id="password" name="password" type="password" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="confirmPassword">Confirm Password</Label>
                        <Input id="confirmPassword" name="confirmPassword" type="password" />
                    </div>
                </div>
            )}
            
            <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select name="status" defaultValue={customer?.status || 'New'}>
                    <SelectTrigger id="status">
                        <SelectValue placeholder="Select status" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Active">Active</SelectItem>
                        <SelectItem value="New">New</SelectItem>
                        <SelectItem value="Inactive">Inactive</SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label htmlFor="notes">Admin Notes</Label>
                <Textarea id="notes" name="notes" defaultValue={customer?.notes} placeholder="Internal notes about the customer..." />
            </div>

             <DialogFooter className="pt-4">
                <Button type="submit" variant="accent">{customer ? "Save Changes" : "Create Customer"}</Button>
            </DialogFooter>
        </form>
    );
}
