
"use client"

import * as React from "react"
import { TrendingUp } from "lucide-react"
import { Label, Pie, PieChart, Sector } from "recharts"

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
import { Button } from "../ui/button"

const chartData = [
  { browser: "chrome", visitors: 275, fill: "var(--color-chrome)" },
  { browser: "safari", visitors: 200, fill: "var(--color-safari)" },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  chrome: {
    label: "Returning",
    color: "hsl(var(--primary))",
  },
  safari: {
    label: "New",
    color: "hsl(var(--primary) / 0.1)",
  },
}

export function ConversionsChart() {
  const [activeBrowser, setActiveBrowser] = React.useState(chartData[0].browser)

  const activeIndex = React.useMemo(
    () => chartData.findIndex((item) => item.browser === activeBrowser),
    [activeBrowser]
  )
  const allVisitors = React.useMemo(() => {
    return chartData.reduce((acc, curr) => acc + curr.visitors, 0)
  }, [])

  return (
    <Card className="flex flex-col h-full">
      <CardHeader className="items-start pb-0">
        <CardTitle>Conversions</CardTitle>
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
              dataKey="visitors"
              nameKey="browser"
              innerRadius={80}
              strokeWidth={5}
              activeIndex={activeIndex}
              activeShape={({
                outerRadius = 0,
                ...props
              }) => (
                <g>
                  <Sector {...props} outerRadius={outerRadius + 10} />
                  <Sector
                    {...props}
                    outerRadius={outerRadius}
                    innerRadius={outerRadius - 8}
                  />
                </g>
              )}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    const topEntry = chartData[0];
                    return (
                      <>
                        <text
                          x={viewBox.cx}
                          y={viewBox.cy}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-foreground text-3xl font-bold"
                        >
                          {`${((topEntry.visitors / allVisitors) * 100).toFixed(1)}%`}
                        </text>
                        <text
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 20}
                          textAnchor="middle"
                          dominantBaseline="middle"
                          className="fill-muted-foreground"
                        >
                          Returning Customer
                        </text>
                      </>
                    )
                  }
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
      <CardFooter className="flex-col gap-2 text-sm items-start p-4">
        <div className="flex items-center justify-between w-full">
            <div className="text-muted-foreground">
                <span className="font-semibold">This Week</span>
                <p className="text-xl font-bold text-foreground">23.5k</p>
            </div>
             <div className="text-muted-foreground text-right">
                <span className="font-semibold">Last Week</span>
                <p className="text-xl font-bold text-foreground">41.05k</p>
            </div>
        </div>
        <Button variant="outline" className="w-full">
            View Details
        </Button>
      </CardFooter>
    </Card>
  )
}
