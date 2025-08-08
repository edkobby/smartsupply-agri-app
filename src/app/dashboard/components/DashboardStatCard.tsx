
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
    <Card className={cn("group hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1", color)}>
      <Link href={link} className="block h-full">
        <CardHeader className="pb-2">
          <div className="flex justify-between items-start">
            <CardTitle className="text-base font-bold text-primary">{title}</CardTitle>
            <div className="p-2 rounded-full bg-black/5">
                <Icon className={cn("h-6 w-6", iconColor)} />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-4xl font-bold text-primary">{value}</p>
          <p className="text-sm text-muted-foreground">{description}</p>
        </CardContent>
      </Link>
    </Card>
  );
};
