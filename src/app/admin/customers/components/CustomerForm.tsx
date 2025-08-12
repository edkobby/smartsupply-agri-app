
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

interface CustomerFormProps {
    customer?: Customer | null;
}

export function CustomerForm({ customer }: CustomerFormProps) {
    const { toast } = useToast();

    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const customerName = formData.get('name') as string;
        toast({
            title: customer ? "Customer Updated" : "Customer Created",
            description: `${customerName}'s profile has been successfully saved.`,
        });
        // Here you would typically close the dialog.
        // This functionality is handled by the Dialog component itself when the form is inside.
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" defaultValue={customer?.name} placeholder="e.g. Ama Odame" />
                </div>
                <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <Input id="email" name="email" type="email" defaultValue={customer?.email} placeholder="e.g. ama.o@example.com" />
                </div>
            </div>
            <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input id="location" name="location" defaultValue={customer?.location} placeholder="e.g. Accra, Ghana" />
            </div>
             <div className="space-y-2">
                <Label htmlFor="status">Status</Label>
                <Select name="status" defaultValue={customer?.status}>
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
             <DialogFooter className="pt-4">
                <Button type="submit" variant="accent">{customer ? "Save Changes" : "Create Customer"}</Button>
            </DialogFooter>
        </form>
    );
}
