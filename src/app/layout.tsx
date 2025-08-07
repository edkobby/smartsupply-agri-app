
import type {Metadata} from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/toaster';
import { NewsletterSection } from '@/components/home/NewsletterSection';
import { CartProvider } from '@/hooks/useCart';

export const metadata: Metadata = {
  title: 'SmartSupply Agri',
  description: 'Fresh from the farm, direct to your door.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const childProps = (children as React.ReactElement)?.props;
  const segment = childProps?.childProp?.segment;

  const isAuthPage = segment === '(auth)';
  const isDashboardPage = segment === 'dashboard';
  const isInfoPage = segment === '(info)';
  
  // A simplified check for farmer storefronts
  const isFarmerStorefront = childProps?.childProp?.parallelRoutes?.children?.props?.childProp?.segment?.startsWith('[id]');

  const showNewsletter = !isAuthPage && !isDashboardPage && !isInfoPage && !isFarmerStorefront;
  const showHeaderFooter = !isAuthPage && !isDashboardPage;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet"></link>
      </head>
      <body className="font-body antialiased">
        <CartProvider>
            {showHeaderFooter ? (
               <div className="flex flex-col min-h-screen">
                  <Header />
                  <main className="flex-grow">{children}</main>
                  {showNewsletter && <NewsletterSection />}
                  <Footer />
              </div>
            ) : (
              <main>{children}</main>
            )}
           
            <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}
