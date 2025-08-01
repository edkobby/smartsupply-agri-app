
export default function InfoPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4">
      <div className="prose prose-lg max-w-none mx-auto">{children}</div>
    </div>
  );
}
