
import Image from 'next/image';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface WelcomeBannerProps {
  name: string;
}

export const WelcomeBanner = ({ name }: WelcomeBannerProps) => {
  return (
    <div className="relative rounded-xl overflow-hidden p-8 flex items-center min-h-[200px] text-white">
      <div className="absolute inset-0 z-0">
        <Image 
          src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2940&auto=format&fit=crop"
          alt="Fresh produce background"
          fill
          className="object-cover"
          priority
          data-ai-hint="organic produce"
        />
        <div className="absolute inset-0 bg-primary/70 backdrop-blur-sm"></div>
      </div>
      <div className="relative z-10 flex items-center gap-4">
        <Avatar className="h-16 w-16 border-4 border-white/50">
          <AvatarImage src={`https://i.pravatar.cc/150?u=${name}`} alt={name} data-ai-hint="person portrait" />
          <AvatarFallback>{name.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
          <h1 className="text-3xl font-bold">Hi {name},</h1>
          <p className="text-lg text-white/90">welcome back! Here's a quick overview of your account.</p>
        </div>
      </div>
    </div>
  );
};
