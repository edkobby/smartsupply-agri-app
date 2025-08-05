
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function ProfilePage() {
    return (
        <div>
            <h1 className="text-3xl font-bold text-primary mb-2">Edit Profile</h1>
            <p className="text-muted-foreground mb-8">Update your personal information.</p>
            <Card>
                <CardHeader>
                    <CardTitle>Profile Information</CardTitle>
                    <CardDescription>
                        This is a placeholder for the profile editing form.
                    </CardDescription>
                </CardHeader>
            </Card>
        </div>
    )
}
