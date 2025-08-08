
"use client"
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { CheckCircle, XCircle } from 'lucide-react';

interface ProfileCompletionCardProps {
  percentage: number;
}

const checklistItems = [
    { label: "Email verified", completed: true },
    { label: "Phone number added", completed: false },
    { label: "Shipping address saved", completed: true },
    { label: "Payment method on file", completed: false },
]

export const ProfileCompletionCard = ({ percentage }: ProfileCompletionCardProps) => {
  return (
    <Card className="bg-primary/5 border-primary/10 h-full">
      <CardHeader>
        <CardTitle className="text-lg font-bold">Profile Completion</CardTitle>
        <CardDescription>Complete your profile to enhance your experience.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <Progress value={percentage} className="flex-grow h-3" />
          <span className="font-bold text-primary">{percentage}%</span>
        </div>
        <ul className="space-y-2 mt-4 text-sm">
            {checklistItems.map(item => (
                <li key={item.label} className="flex items-center gap-2">
                    {item.completed ? 
                        <CheckCircle className="h-4 w-4 text-primary" /> : 
                        <XCircle className="h-4 w-4 text-muted-foreground" />
                    }
                    <span className={item.completed ? 'text-primary' : 'text-muted-foreground'}>{item.label}</span>
                </li>
            ))}
        </ul>
         {percentage < 100 && (
            <div className='mt-6'>
                <Button asChild variant="accent" className='w-full'>
                    <Link href="/dashboard/profile">Finish your profile</Link>
                </Button>
            </div>
         )}
      </CardContent>
    </Card>
  );
};
