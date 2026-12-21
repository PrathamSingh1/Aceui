import { TableOfContents } from "@/components/layout/toc";
export default function DetailLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="grid items-start xl:grid-cols-[minmax(0,1fr)_150px] xl:gap-8 2xl:-mr-4 2xl:grid-cols-[minmax(0,1fr)_200px] 2xl:gap-[116px]">
      <div className="max-w-6xl min-w-0 2xl:max-w-none">{children}</div>
      <TableOfContents componentPage />
    </section>
  );
}
