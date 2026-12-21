import { notFound } from "next/navigation";
import { productFor } from "@/lib/products";
import { DevicePreview } from "./device-preview";

export default async function TemplatePreview({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ device?: string | string[] }>;
}) {
  const { slug } = await params;
  const template = productFor("templates", slug);
  if (!template?.details) notFound();
  const { device } = await searchParams;
  return (
    <DevicePreview
      slug={slug}
      title={template.title}
      initial={device === "mobile" || device === "tablet" ? device : "desktop"}
      checkout={template.details.checkoutUrl}
    />
  );
}
