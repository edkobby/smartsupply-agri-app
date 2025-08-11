
import { Button } from "@/components/ui/button"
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
  TableRow,
} from "@/components/ui/table"
import { Check, X } from "lucide-react"

const requests = [
    { name: 'Riverbend Farms', date: '2024-07-28', store: 'Riverbend Organics'},
    { name: 'Mountain View Produce', date: '2024-07-27', store: 'MVP Fresh'},
    { name: 'Coastal Growers', date: '2024-07-26', store: 'Coastal Harvest'},
]
  
  export function FarmerRequestsTable() {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Farmer Requests</CardTitle>
          <CardDescription>
            {requests.length} new farmers waiting for approval.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableBody>
              {requests.map(request => (
                 <TableRow key={request.name}>
                    <TableCell>
                        <div className="font-medium">{request.name}</div>
                        <div className="text-sm text-muted-foreground">
                            {request.store}
                        </div>
                    </TableCell>
                    <TableCell className="text-right">
                         <div className="flex gap-2 justify-end">
                            <Button size="icon" variant="outline" className="h-8 w-8 text-green-600 hover:bg-green-100 hover:text-green-700 border-green-300">
                                <Check className="h-4 w-4"/>
                            </Button>
                            <Button size="icon" variant="outline" className="h-8 w-8 text-red-600 hover:bg-red-100 hover:text-red-700 border-red-300">
                                <X className="h-4 w-4"/>
                            </Button>
                         </div>
                    </TableCell>
                 </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    )
  }
  
