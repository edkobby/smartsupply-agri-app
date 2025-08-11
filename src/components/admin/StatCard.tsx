import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowUp, ArrowDown, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface StatCardProps {
  title: string;
  value: string;
  percentage: number;
  trend: 'up' | 'down';
  period: string;
  icon: LucideIcon;
}

export const StatCard = ({ title, value, percentage, trend, period, icon: Icon }: StatCardProps) => {
  const trendColor = trend === 'up' ? 'text-green-500' : 'text-red-500';
  const TrendIcon = trend === 'up' ? ArrowUp : ArrowDown;

  return (
    <Card className="shadow-sm hover:shadow-lg transition-shadow">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
            <div className="p-3 rounded-full bg-primary/10">
                <Icon className="h-6 w-6 text-primary" />
            </div>
        </div>
      </CardHeader>
      <CardContent>
        <p className="text-xs text-muted-foreground">{title}</p>
        <p className="text-2xl font-bold text-primary">{value}</p>
        <div className="flex items-center gap-1 text-xs mt-2">
            <span className={cn('flex items-center font-semibold', trendColor)}>
                <TrendIcon className="h-3 w-3 mr-1" />
                {Math.abs(percentage)}%
            </span>
            <span className="text-muted-foreground">{period}</span>
             <Link href="#" className="ml-auto text-primary font-semibold hover:underline">
                View More
            </Link>
        </div>
      </CardContent>
    </Card>
  );
};
