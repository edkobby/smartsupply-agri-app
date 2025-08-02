


export default function InfoPagesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="pb-16 sm:pb-24">
      <div className="prose-lg max-w-none mx-auto py-16 sm:py-24 px-4">{children}</div>
    </div>
  );
}

