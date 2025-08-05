
import Link from 'next/link';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ArrowRight, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DashboardStatCardProps {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
  link: string;
  color?: string;
  iconColor?: string;
}

export const DashboardStatCard = ({ title, value, description, icon: Icon, link, color, iconColor }: DashboardStatCardProps) => {
  return (
    <Card className={cn("group hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1", color)}>
      <Link href={link} className="block h-full p-6">
        <div className="flex justify-between items-start">
            <div className={cn("p-3 rounded-full bg-black/5", color)}>
                <Icon className={cn("h-6 w-6", iconColor)} />
            </div>
            <p className="text-3xl font-bold text-primary">{value}</p>
        </div>
        <div className="mt-4">
            <h3 className="text-lg font-semibold text-primary">{title}</h3>
            <p className="text-sm text-muted-foreground">{description}</p>
        </div>
        <div className="flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors mt-4">
            View Details
            <ArrowRight className="h-4 w-4 ml-2 transform transition-transform group-hover:translate-x-1" />
        </div>
      </Link>
    </Card>
  );
};
