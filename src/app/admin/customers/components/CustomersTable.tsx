
"use client";

import * as React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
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
import type { Customer } from "@/lib/types";
import { CustomerForm } from "./CustomerForm";
import { useToast } from "@/hooks/use-toast";
import { CustomerDetails } from "./CustomerDetails";

const customers: Customer[] = [
    { id: '1', name: 'Olivia Martin', email: 'olivia.martin@email.com', avatar: 'https://i.pravatar.cc/150?u=olivia-martin', location: 'Accra, Ghana', orders: 12, totalSpent: 1250.75, status: 'Active', phone: '024-123-4567' },
    { id: '2', name: 'Jackson Lee', email: 'jackson.lee@email.com', avatar: 'https://i.pravatar.cc/150?u=jackson-lee', location: 'Kumasi, Ghana', orders: 8, totalSpent: 890.50, status: 'Active', phone: '020-987-6543' },
    { id: '3', name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', avatar: 'https://i.pravatar.cc/150?u=isabella-nguyen', location: 'Takoradi, Ghana', orders: 25, totalSpent: 3450.00, status: 'Active', phone: '055-555-1234' },
    { id: '4', name: 'William Kim', email: 'will@email.com', avatar: 'https://i.pravatar.cc/150?u=william-kim', location: 'Cape Coast, Ghana', orders: 5, totalSpent: 320.00, status: 'New', phone: '027-890-1234' },
    { id: '5', name: 'Sophia Davis', email: 'sophia.davis@email.com', avatar: 'https://i.pravatar.cc/150?u=sophia-davis', location: 'Tema, Ghana', orders: 2, totalSpent: 95.20, status: 'New', phone: '026-456-7890' },
    { id: '6', name: 'Liam Garcia', email: 'liam.garcia@email.com', avatar: 'https://i.pravatar.cc/150?u=liam-garcia', location: 'Sunyani, Ghana', orders: 0, totalSpent: 0, status: 'Inactive', phone: '050-111-2222' },
];

export function CustomersTable() {
    const { toast } = useToast();
    const [dialogContent, setDialogContent] = React.useState<React.ReactNode | null>(null);
    const [isDialogOpen, setIsDialogOpen] = React.useState(false);

    const handleDelete = (customerName: string) => {
        toast({
            title: "Customer Deleted",
            description: `${customerName} has been removed successfully.`,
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
                <TableHead>
                  Customer
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  Status
                </TableHead>
                <TableHead>
                    <Button variant="ghost" className="px-2">
                        Orders <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                <TableHead className="text-right">
                    <Button variant="ghost" className="px-2">
                        Total Spent <ArrowUpDown className="ml-2 h-4 w-4" />
                    </Button>
                </TableHead>
                 <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {customers.map(customer => (
                <TableRow key={customer.id}>
                    <TableCell>
                        <div className="flex items-center gap-4">
                           <Avatar className="h-10 w-10">
                              <AvatarImage src={customer.avatar} alt={customer.name} data-ai-hint="person portrait" />
                              <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                            <div>
                                <div className="font-medium">{customer.name}</div>
                                <div className="text-sm text-muted-foreground">
                                {customer.email}
                                </div>
                            </div>
                        </div>
                    </TableCell>
                    <TableCell className="hidden sm:table-cell">
                        <Badge variant={customer.status === 'Active' ? 'secondary' : customer.status === 'New' ? 'default' : 'outline'}>
                            {customer.status}
                        </Badge>
                    </TableCell>
                    <TableCell className="text-center font-medium">
                        {customer.orders}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                       ₵{customer.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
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
                                                <DialogTitle>Customer Details</DialogTitle>
                                                <DialogDescription>Viewing details for {customer.name}.</DialogDescription>
                                            </DialogHeader>
                                            <CustomerDetails customer={customer} />
                                        </>
                                    )}>
                                        <Eye className="mr-2 h-4 w-4" />
                                        View Details
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onSelect={() => openDialog(
                                        <>
                                            <DialogHeader>
                                                <DialogTitle>Edit Customer</DialogTitle>
                                                <DialogDescription>Update the profile for {customer.name}.</DialogDescription>
                                            </DialogHeader>
                                            <CustomerForm customer={customer} onSuccess={closeDialog} />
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
                                        This action cannot be undone. This will permanently delete {customer.name}'s account and remove their data from our servers.
                                    </AlertDialogDescription>
                                </AlertDialogHeader>
                                <AlertDialogFooter>
                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                    <AlertDialogAction onClick={() => handleDelete(customer.name)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                </AlertDialogFooter>
                            </AlertDialogContent>
                        </AlertDialog>
                    </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogContent className="sm:max-w-2xl">
                {dialogContent}
            </DialogContent>
        </Dialog>
        </>
    );
}
