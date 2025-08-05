
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function OrdersPage() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-primary mb-2">My Orders</h1>
            <p className="text-muted-foreground mb-8">View and manage your order history.</p>
            <Card>
                <CardHeader>
                    <CardTitle>Order History</CardTitle>
                    <CardDescription>
                        This is a placeholder for the order history table.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    )
}
