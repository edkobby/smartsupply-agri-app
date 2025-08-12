
"use client";

import * as React from "react";
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal, ArrowUpDown, Eye, Edit, Trash2 } from "lucide-react";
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
import type { Farm } from "@/lib/types";
import { useToast } from "@/hooks/use-toast";
import { farms } from "@/lib/data";
import { FarmerForm } from "./FarmerForm";
import { FarmerDetails } from "./FarmerDetails";

export function FarmersTable() {
    const { toast } = useToast();
    const [dialogContent, setDialogContent] = React.useState<React.ReactNode | null>(null);
    const [isDialogOpen, setIsDialogOpen] = React.useState(false);

    const handleDelete = (farmName: string) => {
        toast({
            title: "Farmer Deleted",
            description: `${farmName} has been removed successfully.`,
            variant: "destructive",
        })
    }

    const openDialog = (content: React.ReactNode) => {
        setDialogContent(content);
        setIsDialogOpen(true);
    }
    
    const closeDialog = () => {
        setIsDialogOpen(false);
        setDialogContent(null);
    }

    return (
        <>
         <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Farmer</TableHead>
                <TableHead className="hidden sm:table-cell">Status</TableHead>
                <TableHead>
                    <Button variant="ghost" className="px-2">
                        Products <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead className="text-right">
                    <Button variant="ghost" className="px-2">
                        Total Sales <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                 <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {farms.map(farm => (
                <TableRow key={farm.id}>
                    <TableCell>
                        <div className="flex items-center gap-4">
                           <Image src={farm.logo} alt={farm.name} width={40} height={40} className="rounded-md object-contain bg-white p-1" data-ai-hint={farm.dataAiHint} />
                            <div>
                                <div className="font-medium">{farm.name}</div>
                                <div className="text-sm text-muted-foreground">{farm.email}</div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                        <Badge variant={farm.status === 'Active' ? 'secondary' : farm.status === 'Pending' ? 'default' : 'outline'}>
                            {farm.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-center font-medium">
                        {farm.productsCount}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                       ₵{farm.totalSales.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>
                        <AlertDialog>
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button aria-haspopup="true" size="icon" variant="ghost">
                                        <MoreHorizontal className="h-4 w-4" />
                                        <span className="sr-only">Toggle menu</span>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end">
                                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                    <DropdownMenuItem onSelect={() => openDialog(
                                        <>
                                            <DialogHeader>
                                                <DialogTitle>Farmer Details</DialogTitle>
                                                <DialogDescription>Viewing details for {farm.name}.</DialogDescription>
                                            </DialogHeader>
                                            <FarmerDetails farm={farm} />
                                        </>
                                    )}>
                                        <Eye className="mr-2 h-4 w-4" />
                                        View Details
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => openDialog(
                                        <>
                                            <DialogHeader>
                                                <DialogTitle>Edit Farmer</DialogTitle>
                                                <DialogDescription>Update the profile for {farm.name}.</DialogDescription>
                                            </DialogHeader>
                                            <FarmerForm farm={farm} onSuccess={closeDialog} />
                                        </>
                                    )}>
                                        <Edit className="mr-2 h-4 w-4" />
                                        Edit
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <AlertDialogTrigger asChild>
                                         <DropdownMenuItem className="text-destructive focus:text-destructive" onSelect={(e) => e.preventDefault()}>
                                            <Trash2 className="mr-2 h-4 w-4" />
                                            Delete
                                        </DropdownMenuItem>
                                    </AlertDialogTrigger>
                                </DropdownMenuContent>
                            </DropdownMenu>
                            <AlertDialogContent>
                                <AlertDialogHeader>
                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                    <AlertDialogDescription>
                                        This action cannot be undone. This will permanently delete {farm.name}'s account and remove their data from our servers.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(farm.name)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-3xl">
                {dialogContent}
            </DialogContent>
        </Dialog>
        </>
    );
}
