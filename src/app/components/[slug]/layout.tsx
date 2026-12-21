import { TableOfContents } from "@/components/layout/toc";
export default function DetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="grid items-start xl:grid-cols-[minmax(0,1fr)_150px] xl:gap-8">
      <div className="max-w-6xl min-w-0">{children}</div>
      <TableOfContents />
    </section>
  );
}
