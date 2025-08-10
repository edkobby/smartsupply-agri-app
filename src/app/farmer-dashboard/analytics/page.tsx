
"use client"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { StatCard } from "../components/StatCard"
import { DollarSign, Package, ShoppingCart, Activity } from "lucide-react"
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from "recharts"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import { products } from "@/lib/data"
import Image from "next/image"
import { Progress } from "@/components/ui/progress"

const salesData = [
  { month: "Jan", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Feb", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Mar", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Apr", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "May", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Jun", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Jul", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Aug", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Sep", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Oct", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Nov", total: Math.floor(Math.random() * 5000) + 1000 },
  { month: "Dec", total: Math.floor(Math.random() * 5000) + 1000 },
]

const chartConfig = {
  total: {
    label: "Total Sales",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig


const SalesOverviewChart = () => (
    <Card>
        <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
            <CardDescription>Your sales performance over the last 12 months.</CardDescription>
        </CardHeader>
        <CardContent className="pl-2">
            <ChartContainer config={chartConfig} className="h-[350px] w-full">
                <BarChart data={salesData}>
                    <CartesianGrid vertical={false} />
                    <XAxis
                        dataKey="month"
                        tickLine={false}
                        tickMargin={10}
                        axisLine={false}
                    />
                    <YAxis
                        tickLine={false}
                        axisLine={false}
                        tickMargin={10}
                        tickFormatter={(value) => `₵${value / 1000}k`}
                    />
                    <ChartTooltip
                        cursor={false}
                        content={<ChartTooltipContent 
                            formatter={(value) => `₵${Number(value).toLocaleString()}`}
                        />}
                    />
                    <Bar dataKey="total" fill="var(--color-total)" radius={8} />
                </BarChart>
            </ChartContainer>
        </CardContent>
    </Card>
);

const TopProductsTable = () => {
    const topProducts = [...products].sort((a,b) => b.reviews * b.price - a.reviews * a.price).slice(0, 5);

    return (
        <Card>
            <CardHeader>
                <CardTitle>Top Products</CardTitle>
                <CardDescription>Your best-selling products this month.</CardDescription>
            </CardHeader>
            <CardContent>
                 <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Product</TableHead>
                            <TableHead>Sold</TableHead>
                            <TableHead className="text-right">Revenue</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {topProducts.map(product => (
                            <TableRow key={product.id}>
                                <TableCell>
                                    <div className="flex items-center gap-4">
                                        <Image src={product.images[0]} alt={product.name} width={40} height={40} className="rounded-md object-cover" data-ai-hint={product.dataAiHint || 'product image'} />
                                        <span className="font-semibold">{product.name}</span>
                                    </div>
                                </TableCell>
                                <TableCell>{product.reviews}</TableCell>
                                <TableCell className="text-right">₵{(product.reviews * product.price).toFixed(2)}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}

export default function FarmerAnalyticsPage() {
    return (
        <div className="space-y-8">
             <div>
                <h1 className="text-3xl font-bold text-primary">Analytics</h1>
                <p className="text-muted-foreground">Get insights into your store's performance.</p>
            </div>
            
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                 <StatCard 
                    title="Total Revenue"
                    value="₵25,842.50"
                    description="+20.1% from last month"
                    icon={DollarSign}
                    color="text-green-500"
                />
                 <StatCard 
                    title="Total Orders"
                    value="1,250"
                    description="+15.3% from last month"
                    icon={ShoppingCart}
                     color="text-orange-500"
                />
                 <StatCard 
                    title="Avg. Order Value"
                    value="₵20.67"
                    description="+5.2% from last month"
                    icon={Package}
                     color="text-blue-500"
                />
                 <StatCard 
                    title="Conversion Rate"
                    value="3.25%"
                    description="+1.8% from last month"
                    icon={Activity}
                     color="text-purple-500"
                />
            </div>

            <div className="grid gap-8 grid-cols-1 lg:grid-cols-3">
                <div className="lg:col-span-2">
                    <SalesOverviewChart />
                </div>
                <div className="lg:col-span-1">
                    <TopProductsTable />
                </div>
            </div>

        </div>
    )
}
