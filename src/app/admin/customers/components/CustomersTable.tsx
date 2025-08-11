
"use client";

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
import { MoreHorizontal, ArrowUpDown } from "lucide-react";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Customer } from "@/lib/types";

const customers: Customer[] = [
    { id: '1', name: 'Olivia Martin', email: 'olivia.martin@email.com', avatar: 'https://i.pravatar.cc/150?u=olivia-martin', location: 'Accra, Ghana', orders: 12, totalSpent: 1250.75, status: 'Active' },
    { id: '2', name: 'Jackson Lee', email: 'jackson.lee@email.com', avatar: 'https://i.pravatar.cc/150?u=jackson-lee', location: 'Kumasi, Ghana', orders: 8, totalSpent: 890.50, status: 'Active' },
    { id: '3', name: 'Isabella Nguyen', email: 'isabella.nguyen@email.com', avatar: 'https://i.pravatar.cc/150?u=isabella-nguyen', location: 'Takoradi, Ghana', orders: 25, totalSpent: 3450.00, status: 'Active' },
    { id: '4', name: 'William Kim', email: 'will@email.com', avatar: 'https://i.pravatar.cc/150?u=william-kim', location: 'Cape Coast, Ghana', orders: 5, totalSpent: 320.00, status: 'New' },
    { id: '5', name: 'Sophia Davis', email: 'sophia.davis@email.com', avatar: 'https://i.pravatar.cc/150?u=sophia-davis', location: 'Tema, Ghana', orders: 2, totalSpent: 95.20, status: 'New' },
    { id: '6', name: 'Liam Garcia', email: 'liam.garcia@email.com', avatar: 'https://i.pravatar.cc/150?u=liam-garcia', location: 'Sunyani, Ghana', orders: 0, totalSpent: 0, status: 'Inactive' },
];

export function CustomersTable() {
    return (
         <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  Customer
                </TableHead>
                <TableHead className="hidden sm:table-cell">
                  Status
                </TableHead>
                <TableHead className="hidden md:table-cell">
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
                    <TableCell className="hidden md:table-cell text-center font-medium">
                        {customer.orders}
                    </TableCell>
                    <TableCell className="text-right font-medium">
                       ₵{customer.totalSpent.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </TableCell>
                    <TableCell>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                            <Button
                                aria-haspopup="true"
                                size="icon"
                                variant="ghost"
                            >
                                <MoreHorizontal className="h-4 w-4" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-destructive">Delete</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
    )
}
