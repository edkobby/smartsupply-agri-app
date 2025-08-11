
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const chartData = [
  { month: "Jan", pageViews: 2000, clicks: 1200 },
  { month: "Feb", pageViews: 3000, clicks: 1800 },
  { month: "Mar", pageViews: 4500, clicks: 3000 },
  { month: "Apr", pageViews: 5000, clicks: 3500 },
  { month: "May", pageViews: 4200, clicks: 2800 },
  { month: "Jun", pageViews: 6000, clicks: 4000 },
  { month: "Jul", pageViews: 5500, clicks: 3800 },
  { month: "Aug", pageViews: 7000, clicks: 5000 },
  { month: "Sep", pageViews: 8500, clicks: 6000 },
  { month: "Oct", pageViews: 7500, clicks: 5500 },
  { month: "Nov", pageViews: 6800, clicks: 4800 },
  { month: "Dec", pageViews: 8000, clicks: 5800 },
]

const chartConfig = {
  pageViews: {
    label: "Page Views",
    color: "hsl(var(--primary))",
  },
  clicks: {
    label: "Clicks",
    color: "hsl(var(--secondary))",
  },
} satisfies ChartConfig

export function PerformanceChart() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex justify-between items-center">
            <div>
                <CardTitle>Performance</CardTitle>
            </div>
            <Tabs defaultValue="1Y" className="w-auto">
              <TabsList className="h-8">
                <TabsTrigger value="ALL" className="px-2 text-xs">ALL</TabsTrigger>
                <TabsTrigger value="1M" className="px-2 text-xs">1M</TabsTrigger>
                <TabsTrigger value="6M" className="px-2 text-xs">6M</TabsTrigger>
                <TabsTrigger value="1Y" className="px-2 text-xs">1Y</TabsTrigger>
              </TabsList>
            </Tabs>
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
              tickLine={false}
              axisLine={false}
              tickMargin={8}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="pageViews" fill="var(--color-pageViews)" radius={4} barSize={20} />
            <Line type="monotone" dataKey="clicks" stroke="var(--color-clicks)" strokeWidth={2} dot={false} />
          </ComposedChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
