
"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { Label, Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

const chartData = [
  { category: "Vegetables", orders: 275, fill: "var(--color-vegetables)" },
  { category: "Fruits", orders: 200, fill: "var(--color-fruits)" },
  { category: "Dairy", orders: 187, fill: "var(--color-dairy)" },
  { category: "Meat", orders: 173, fill: "var(--color-meat)" },
  { category: "Other", orders: 90, fill: "var(--color-other)" },
]

const chartConfig = {
  orders: {
    label: "Orders",
  },
  vegetables: {
    label: "Vegetables",
    color: "hsl(var(--primary))",
  },
  fruits: {
    label: "Fruits",
    color: "hsl(var(--secondary))",
  },
  dairy: {
    label: "Dairy",
    color: "hsl(var(--accent))",
  },
  meat: {
    label: "Meat",
    color: "hsl(var(--destructive))",
  },
  other: {
    label: "Other",
    color: "hsl(var(--muted-foreground))",
  },
}

export function OrdersByCategoryChart() {
  const totalOrders = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.orders, 0)
  }, [])

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="items-center pb-0">
        <CardTitle>Orders by Category</CardTitle>
        <CardDescription>This month's order distribution</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[300px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="orders"
              nameKey="category"
              innerRadius={60}
              strokeWidth={5}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          {totalOrders.toLocaleString()}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground"
                        >
                          Orders
                        </tspan>
                      </text>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm">
        <div className="flex items-center gap-2 font-medium leading-none">
          Trending up by 5.2% this month <TrendingUp className="h-4 w-4" />
        </div>
        <div className="leading-none text-muted-foreground">
          Showing total orders for the last 30 days
        </div>
      </CardFooter>
    </Card>
  )
}
