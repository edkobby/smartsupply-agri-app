import { Logo } from "@/components/shared/Logo";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-4">
       <div className="w-full max-w-md mx-auto">
         <div className="flex justify-center mb-8">
            <Logo />
         </div>
        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
            {children}
        </div>
       </div>
    </div>
  );
}
