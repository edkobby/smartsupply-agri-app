import Link from 'next/link';
import Image from 'next/image';

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" className={`group flex items-center gap-2 ${className}`}>
      <Image src="https://smartsupplyagridemo.netlify.app/assets/images/logo.svg" alt="SmartSupply Agri Logo" width={40} height={40} />
      <span className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">
        SmartSupply
      </span>
    </Link>
  );
}
