
export default function InfoPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="prose-lg max-w-none mx-auto py-16 sm:py-24 px-4">{children}</div>
    </div>
  );
}
