import Link from 'next/link';
import { Leaf } from 'lucide-react';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2 ${className}`}>
      <div className="bg-primary group-hover:bg-accent transition-colors p-2 rounded-lg">
        <Leaf className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="text-xl font-bold text-primary group-hover:text-accent-foreground transition-colors">
        SmartSupply
      </span>
    </Link>
  );
}
