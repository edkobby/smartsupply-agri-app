
"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlusCircle, Edit, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const addresses = [
    {
        id: 1,
        type: "Shipping",
        isDefault: true,
        name: "John Doe",
        address: "123 Green Way, Farmville, AG 54321",
        phone: "(123) 456-7890"
    },
    {
        id: 2,
        type: "Billing",
        isDefault: false,
        name: "John Doe",
        address: "456 Market St, Apt 2, Oakdale, AG 54322",
        phone: "(123) 555-0101"
    }
];

export function AddressBook() {
  return (
    <div className="space-y-6">
        <div className="text-right">
            <Button>
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Address
            </Button>
        </div>
        <div className="grid gap-6 md:grid-cols-2">
            {addresses.map(addr => (
                <Card key={addr.id}>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="text-lg">{addr.type} Address</CardTitle>
                        {addr.isDefault && <Badge variant="secondary">Default</Badge>}
                    </CardHeader>
                    <CardContent>
                        <div className="space-y-2 text-muted-foreground">
                            <p className="font-semibold text-foreground">{addr.name}</p>
                            <p>{addr.address}</p>
                            <p>Phone: {addr.phone}</p>
                        </div>
                        <div className="mt-4 flex gap-2">
                            <Button variant="outline" size="sm">
                                <Edit className="mr-2 h-4 w-4" />
                                Edit
                            </Button>
                            <Button variant="ghost" size="sm" className="text-destructive hover:text-destructive hover:bg-destructive/10">
                                <Trash2 className="mr-2 h-4 w-4" />
                                Delete
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    </div>
  );
}
