import { Logo } from "@/components/shared/Logo";
import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">
      <div className="flex flex-col items-center justify-center p-8 lg:p-12">
        <div className="w-full max-w-md">
            <div className="mb-8">
                <Logo />
            </div>
            {children}
        </div>
      </div>
      <div className="hidden lg:block relative">
        <Image 
            src="https://images.unsplash.com/photo-1534723452862-4c874018d66d?q=80&w=2940&auto=format&fit=crop"
            alt="A farmer holding a crate of fresh produce"
            fill
            className="object-cover"
            data-ai-hint="farmer holding produce"
        />
        <div className="absolute inset-0 bg-primary/60 flex items-end p-12">
            <div className="text-white max-w-lg">
                <h2 className="text-4xl font-bold">"The earth is the mother of all people, and all people should have equal rights upon it."</h2>
                <p className="mt-4 text-lg opacity-80">- Chief Joseph</p>
            </div>
        </div>
      </div>
    </div>
  );
}
