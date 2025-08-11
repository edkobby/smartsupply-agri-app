
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "../ui/badge";

const pageData = [
  { path: 'rasket/dashboard.html', pageViews: '4265', time: '09m:45s', exitRate: 20.4 },
  { path: 'rasket/chat.html', pageViews: '2584', time: '05m:02s', exitRate: 12.25 },
  { path: 'rasket/auth-login.html', pageViews: '3369', time: '04m:25s', exitRate: 5.2 },
  { path: 'rasket/email.html', pageViews: '985', time: '02m:03s', exitRate: 64.2 },
  { path: 'rasket/social.html', pageViews: '653', time: '15m:56s', exitRate: 2.4 },
];

export function TopPages() {
  return (
    <Card className="h-full">
      <CardHeader>
        <div className="flex justify-between items-center">
            <CardTitle>Top Pages</CardTitle>
             <Button variant="outline" size="sm">
                View All
            </Button>
        </div>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Page Path</TableHead>
              <TableHead>Page Views</TableHead>
              <TableHead>Avg Time on Page</TableHead>
              <TableHead className="text-right">Exit Rate</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pageData.map((page, index) => (
              <TableRow key={index}>
                <TableCell className="font-medium">{page.path}</TableCell>
                <TableCell>{page.pageViews}</TableCell>
                <TableCell>{page.time}</TableCell>
                <TableCell className="text-right">
                    <Badge variant={page.exitRate > 50 ? 'destructive' : page.exitRate > 15 ? 'secondary' : 'default'} className="bg-opacity-20 text-opacity-100">
                        {page.exitRate.toFixed(2)}%
                    </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
