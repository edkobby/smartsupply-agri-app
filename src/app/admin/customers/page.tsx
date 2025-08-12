
"use client";

import * as React from "react";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { PlusCircle, FileUp, ListFilter, Search } from "lucide-react";
import { 
    DropdownMenu, 
    DropdownMenuTrigger, 
    DropdownMenuContent, 
    DropdownMenuLabel, 
    DropdownMenuSeparator, 
    DropdownMenuCheckboxItem 
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { CustomersTable } from "./components/CustomersTable";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { CustomerForm } from "./components/CustomerForm";
import { useToast } from "@/hooks/use-toast";

export default function AdminCustomersPage() {
    const { toast } = useToast();
    const [isAddCustomerOpen, setIsAddCustomerOpen] = React.useState(false);

    const handleExport = () => {
        toast({
            title: "Export Initiated",
            description: "Your customer data is being prepared and will be downloaded shortly.",
        });
    }

    return (
        <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary">Customers</h1>
                    <p className="text-muted-foreground">
                        Manage your customers and view their order history.
                    </p>
                </div>
                 <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="h-9 gap-1" onClick={handleExport}>
                        <FileUp className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Export
                        </span>
                    </Button>
                    <Dialog open={isAddCustomerOpen} onOpenChange={setIsAddCustomerOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm" className="h-9 gap-1">
                                <PlusCircle className="h-3.5 w-3.5" />
                                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                Add Customer
                                </span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-2xl">
                             <DialogHeader>
                                <DialogTitle>Add New Customer</DialogTitle>
                                <DialogDescription>Fill out the form below to create a new customer profile.</DialogDescription>
                            </DialogHeader>
                            <CustomerForm onSuccess={() => setIsAddCustomerOpen(false)} />
                        </DialogContent>
                    </Dialog>
                </div>
            </div>
            <Card>
                <CardContent className="pt-6">
                    <Tabs defaultValue="all">
                        <div className="flex items-center pb-4 gap-4">
                            <TabsList>
                                <TabsTrigger value="all">All</TabsTrigger>
                                <TabsTrigger value="active">Active</TabsTrigger>
                                <TabsTrigger value="new">New</TabsTrigger>
                                <TabsTrigger value="inactive" className="hidden sm:flex">
                                Inactive
                                </TabsTrigger>
                            </TabsList>
                            <div className="ml-auto flex items-center gap-2">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input placeholder="Search customers..." className="pl-9 h-9" />
                                </div>
                                <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="outline" size="sm" className="h-9 gap-1">
                                    <ListFilter className="h-3.5 w-3.5" />
                                    <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                        Filter
                                    </span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Filter by</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuCheckboxItem checked>
                                    Active
                                    </DropdownMenuCheckboxItem>
                                    <DropdownMenuCheckboxItem>New</DropdownMenuCheckboxItem>
                                    <DropdownMenuCheckboxItem>Inactive</DropdownMenuCheckboxItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                        <TabsContent value="all">
                            <CustomersTable />
                        </TabsContent>
                         <TabsContent value="active">
                            <CustomersTable />
                        </TabsContent>
                         <TabsContent value="new">
                            <CustomersTable />
                        </TabsContent>
                         <TabsContent value="inactive">
                           <CustomersTable />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    )
}
