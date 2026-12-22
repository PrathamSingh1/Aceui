import LibraryShell from "@/components/layout/library-shell";
import { TableOfContents } from "@/components/layout/toc";

export default function DocsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LibraryShell>
      <div className="grid items-start xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-8">
        <div className="min-w-0 pr-2 md:pr-4 md:pl-8 lg:pl-12 xl:pl-20 [&>div]:max-w-6xl">
          {children}
        </div>
        <TableOfContents />
      </div>
    </LibraryShell>
  );
}
