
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
    <Card className={cn("group hover:shadow-lg transition-shadow", color)}>
      <Link href={link} className="block h-full">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="text-base font-semibold">{title}</CardTitle>
            <div className="p-2 rounded-full bg-black/5">
                <Icon className={cn("h-6 w-6", iconColor)} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-3xl font-bold text-primary">{value}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
        <div className="p-4 pt-0">
          <div className="flex items-center text-sm font-semibold text-primary group-hover:text-accent transition-colors">
            View Details
            <ArrowRight className="h-4 w-4 ml-2 transform transition-transform group-hover:translate-x-1" />
          </div>
        </div>
      </Link>
    </Card>
  );
};
