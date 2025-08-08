
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function OrdersPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-primary mb-6">My Orders</h1>
            <Card>
                <CardHeader>
                    <CardTitle>Order History</CardTitle>
                </CardHeader>
                <CardContent>
                    <p>This is a placeholder for the order history page. A full implementation would include a sortable, filterable table of all past and current orders.</p>
                </CardContent>
            </Card>
        </div>
    )
}
