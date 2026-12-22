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
        <div className="mx-auto w-full max-w-2xl min-w-0 py-6 md:px-4 md:py-14">
          {children}
        </div>
        <TableOfContents />
      </div>
    </LibraryShell>
  );
}
