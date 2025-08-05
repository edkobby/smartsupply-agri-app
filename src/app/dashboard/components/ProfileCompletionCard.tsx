
"use client"
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UserCheck, CheckCircle, XCircle } from 'lucide-react';

interface ProfileCompletionCardProps {
  percentage: number;
}

const completionItems = [
    { label: "Email verified", completed: true },
    { label: "Phone number missing", completed: false },
    { label: "Shipping address added", completed: true },
]

export const ProfileCompletionCard = ({ percentage }: ProfileCompletionCardProps) => {
  return (
    <Card className="bg-primary/5 border-primary/10 h-full flex flex-col">
      <CardHeader>
        <div className="flex items-start gap-4">
            <div className="p-3 rounded-full bg-primary/10">
                <UserCheck className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle className="text-lg font-bold">Profile Completion</CardTitle>
                <CardDescription>Complete your profile to enhance your experience.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col">
        <div className="flex items-center gap-4">
          <Progress value={percentage} className="flex-grow h-3" />
          <span className="font-bold text-primary">{percentage}%</span>
        </div>
        <ul className="space-y-3 mt-4 text-sm">
            {completionItems.map(item => (
                <li key={item.label} className="flex items-center gap-2">
                    {item.completed ? <CheckCircle className="h-4 w-4 text-secondary"/> : <XCircle className="h-4 w-4 text-destructive"/>}
                    <span className={item.completed ? 'text-muted-foreground' : 'text-primary font-semibold'}>{item.label}</span>
                </li>
            ))}
        </ul>
        <div className='mt-auto pt-4'>
            <Button asChild variant="accent" className='w-full'>
                <Link href="/dashboard/profile">Finish Your Profile</Link>
            </Button>
        </div>
      </CardContent>
    </Card>
  );
};
