
import { NewsletterSection } from "@/components/home/NewsletterSection";

export default function InfoPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="prose-lg max-w-none mx-auto">{children}</div>
    </div>
  );
}
