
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
import { FarmersTable } from "./components/FarmersTable";
import { 
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog";
import { FarmerForm } from "./components/FarmerForm";
import { useToast } from "@/hooks/use-toast";

export default function AdminFarmersPage() {
    const { toast } = useToast();
    const [isAddFarmerOpen, setIsAddFarmerOpen] = React.useState(false);

    const handleExport = () => {
        toast({
            title: "Export Initiated",
            description: "Farmer data is being prepared and will be downloaded shortly.",
        });
    }

    return (
        <div className="space-y-6">
             <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-primary">Farmers</h1>
                    <p className="text-muted-foreground">
                        Manage your farm partners and their storefronts.
                    </p>
                </div>
                 <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm" className="h-9 gap-1" onClick={handleExport}>
                        <FileUp className="h-3.5 w-3.5" />
                        <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                        Export
                        </span>
                    </Button>
                    <Dialog open={isAddFarmerOpen} onOpenChange={setIsAddFarmerOpen}>
                        <DialogTrigger asChild>
                            <Button size="sm" className="h-9 gap-1">
                                <PlusCircle className="h-3.5 w-3.5" />
                                <span className="sr-only sm:not-sr-only sm:whitespace-nowrap">
                                Add Farmer
                                </span>
                            </Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-3xl">
                             <DialogHeader>
                                <DialogTitle>Onboard New Farmer</DialogTitle>
                                <DialogDescription>Fill out the form to create a new farmer profile and storefront.</DialogDescription>
                            </DialogHeader>
                            <FarmerForm onSuccess={() => setIsAddFarmerOpen(false)} />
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
                                <TabsTrigger value="pending">Pending Approval</TabsTrigger>
                                <TabsTrigger value="inactive" className="hidden sm:flex">
                                Inactive
                                </TabsTrigger>
                            </TabsList>
                            <div className="ml-auto flex items-center gap-2">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                    <Input placeholder="Search farmers..." className="pl-9 h-9" />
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
                                    <DropdownMenuLabel>Filter by Status</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuCheckboxItem checked>Active</DropdownMenuCheckboxItem>
                                    <DropdownMenuCheckboxItem>Pending</DropdownMenuCheckboxItem>
                                    <DropdownMenuCheckboxItem>Inactive</DropdownMenuCheckboxItem>
                                </DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>
                        <TabsContent value="all">
                            <FarmersTable />
                        </TabsContent>
                         <TabsContent value="active">
                            <FarmersTable />
                        </TabsContent>
                         <TabsContent value="pending">
                            <FarmersTable />
                        </TabsContent>
                         <TabsContent value="inactive">
                           <FarmersTable />
                        </TabsContent>
                    </Tabs>
                </CardContent>
            </Card>
        </div>
    )
}
