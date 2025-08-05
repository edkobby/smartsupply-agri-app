
import { OrderHistory } from '../components/OrderHistory';

export default function OrdersPage() {
    return (
        <div className="space-y-8 animate-fade-in-up">
            <div>
                <h1 className="text-3xl font-bold text-primary">My Orders</h1>
                <p className="text-muted-foreground">View and track your order history.</p>
            </div>
            <OrderHistory />
        </div>
    )
}
