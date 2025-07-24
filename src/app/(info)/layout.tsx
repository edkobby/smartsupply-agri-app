export default function InfoPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-12 md:py-16">
      <div className="prose prose-lg max-w-4xl mx-auto">{children}</div>
    </div>
  );
}
