
"use client"
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { UserCheck } from 'lucide-react';

interface ProfileCompletionCardProps {
  percentage: number;
}

export const ProfileCompletionCard = ({ percentage }: ProfileCompletionCardProps) => {
  return (
    <Card className="bg-primary/5 border-primary/10">
      <CardHeader>
        <div className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10">
                <UserCheck className="h-6 w-6 text-primary" />
            </div>
            <div>
                <CardTitle className="text-lg font-bold">Profile Completion</CardTitle>
                <CardDescription>Complete your profile to enhance your experience.</CardDescription>
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          <Progress value={percentage} className="flex-grow h-3" />
          <span className="font-bold text-primary">{percentage}%</span>
        </div>
         {percentage < 100 && (
            <div className='mt-4'>
                <Button asChild variant="link" className='p-0 h-auto'>
                    <Link href="/dashboard/profile">Finish your profile</Link>
                </Button>
            </div>
         )}
      </CardContent>
    </Card>
  );
};
