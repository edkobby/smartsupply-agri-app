
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"

const browserData = [
  { name: 'Chrome', value: '62.5%', amount: '5.06k' },
  { name: 'Firefox', value: '12.3%', amount: '1.5k' },
  { name: 'Safari', value: '9.86%', amount: '1.03k' },
  { name: 'Brave', value: '3.15%', amount: '0.3k' },
  { name: 'Opera', value: '3.01%', amount: '1.58k' },
  { name: 'Falkon', value: '2.8%', amount: '0.01k' },
  { name: 'Web', value: '1.05%', amount: '2.51k' },
  { name: 'Other', value: '6.38%', amount: '3.6k' },
];

export function SessionByBrowser() {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle>Session By Browser</CardTitle>
      </CardHeader>
      <CardContent className="grid gap-4">
        {browserData.map((browser, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="font-medium text-muted-foreground">{browser.name}</span>
            <div className="flex items-center gap-4">
              <span className="text-foreground">{browser.value}</span>
              <span className="text-muted-foreground font-semibold">{browser.amount}</span>
            </div>
          </div>
        ))}
      </CardContent>
       <CardFooter className="pt-4">
        <Button variant="outline" className="w-full">
            View All
        </Button>
      </CardFooter>
    </Card>
  )
}
