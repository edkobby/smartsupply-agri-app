
import { ProfileForm } from '../components/ProfileForm';

export default function ProfilePage() {
    return (
        <div className="space-y-8 animate-fade-in-up">
            <div>
                <h1 className="text-3xl font-bold text-primary">Edit Profile</h1>
                <p className="text-muted-foreground">Update your personal information and preferences.</p>
            </div>
            <ProfileForm />
        </div>
    )
}
