
"use client"

import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, Tooltip, XAxis, YAxis, ComposedChart } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
    ChartContainer,
    ChartTooltip,
    ChartTooltipContent,
    type ChartConfig,
} from "@/components/ui/chart"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const chartData = [
  { month: "Jan", revenue: 2000, orders: 120 },
  { month: "Feb", revenue: 3000, orders: 180 },
  { month: "Mar", revenue: 4500, orders: 300 },
  { month: "Apr", revenue: 5000, orders: 350 },
  { month: "May", revenue: 4200, orders: 280 },
  { month: "Jun", revenue: 6000, orders: 400 },
  { month: "Jul", revenue: 5500, orders: 380 },
  { month: "Aug", revenue: 7000, orders: 500 },
  { month: "Sep", revenue: 8500, orders: 600 },
  { month: "Oct", revenue: 7500, orders: 550 },
  { month: "Nov", revenue: 6800, orders: 480 },
  { month: "Dec", revenue: 8000, orders: 580 },
]

const chartConfig = {
  revenue: {
    label: "Revenue (₵)",
    color: "hsl(var(--primary))",
  },
  orders: {
    label: "Orders",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig

export function SalesChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Sales Over Time</CardTitle>
                <CardDescription>Last 12 months</CardDescription>
            </div>
            <Select defaultValue="1Y">
                <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Select period"/>
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="ALL">All Time</SelectItem>
                    <SelectItem value="1M">1 Month</SelectItem>
                    <SelectItem value="6M">6 Months</SelectItem>
                    <SelectItem value="1Y">1 Year</SelectItem>
                </SelectContent>
            </Select>
        </div>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[300px]">
          <ComposedChart data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <YAxis
              yAxisId="left"
              tickFormatter={(value) => `₵${value / 1000}k`}
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
             <YAxis
                yAxisId="right"
                orientation="right"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="revenue" yAxisId="left" fill="var(--color-revenue)" radius={4} barSize={20} />
            <Line type="monotone" yAxisId="right" dataKey="orders" stroke="var(--color-orders)" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
