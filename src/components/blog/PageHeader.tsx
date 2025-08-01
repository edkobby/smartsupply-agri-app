
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

interface BreadcrumbItem {
  name: string;
  href: string;
}

interface PageHeaderProps {
  title: string;
  description?: string;
  breadcrumb: BreadcrumbItem[];
}

export function PageHeader({ title, description, breadcrumb }: PageHeaderProps) {
  return (
    <div className="bg-primary/5 py-12">
      <div className="container mx-auto text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-primary">{title}</h1>
        {description && (
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            {description}
          </p>
        )}
        <div className="flex items-center justify-center text-sm text-muted-foreground mt-4">
          {breadcrumb.map((item, index) => (
            <div key={item.href} className="flex items-center">
              {index > 0 && <ChevronRight className="h-4 w-4 mx-1" />}
              <Link
                href={item.href}
                className={`hover:text-primary ${index === breadcrumb.length - 1 ? 'text-primary font-semibold' : ''}`}
              >
                {item.name}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
