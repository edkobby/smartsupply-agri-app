
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

interface WelcomeBannerProps {
  name: string;
}

export const WelcomeBanner = ({ name }: WelcomeBannerProps) => {
  return (
    <div className="relative rounded-xl overflow-hidden p-8 flex items-center min-h-[240px] text-white">
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2940&auto=format&fit=crop"
          alt="Customer with fresh produce"
          fill
          className="object-cover"
          data-ai-hint="fresh produce basket"
        />
        <div className="absolute inset-0 bg-primary/70 backdrop-blur-sm"></div>
      </div>
      <div className="relative z-10 flex items-center gap-6">
        <Button asChild variant="ghost" className="w-24 h-24 rounded-full p-0 ring-4 ring-white/30 hover:ring-white transition-all">
          <Link href="/dashboard/profile">
            <Avatar className="h-full w-full">
              <AvatarImage src={`https://i.pravatar.cc/150?u=${name}`} alt={name} data-ai-hint="person portrait" />
              <AvatarFallback>{name.charAt(0)}</AvatarFallback>
            </Avatar>
          </Link>
        </Button>
        <div>
          <h1 className="text-4xl font-bold">Hi {name},</h1>
          <p className="text-xl text-white/90">welcome back to SmartSupply! Here’s a quick overview of your account.</p>
        </div>
      </div>
    </div>
  );
};
