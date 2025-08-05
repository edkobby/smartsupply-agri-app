
import { AddressBook } from '../components/AddressBook';

export default function AddressesPage() {
    return (
        <div className="space-y-8 animate-fade-in-up">
            <div>
                <h1 className="text-3xl font-bold text-primary">My Addresses</h1>
                <p className="text-muted-foreground">Manage your saved shipping and billing addresses.</p>
            </div>
            <AddressBook />
        </div>
    )
}
