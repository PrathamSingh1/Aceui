import {collections,getCollection} from "@/lib/blocks"
import {Collection} from "@/components/blocks/collection"
import {redirect} from "next/navigation"
import {TemplateDetail} from "@/components/store/template-detail"
import Link from "next/link"
import {notFound} from "next/navigation"
import {products,productFor} from "@/lib/products"
import {ExternalLink} from "lucide-react"
export function generateStaticParams() {
  return [
    ...products.map(({ kind, slug }) => ({ kind, slug })),
    ...collections.map(({ slug }) => ({ kind: "blocks", slug })),
  ]
}
export const dynamicParams=false
export default async function ProductPage({params}:{params:Promise<{kind:string;slug:string}>}){
const {kind,slug}=await params
if(kind==="blocks"){
 if(slug==="release-board")redirect("/blocks/dashboards/release-board")
 const group=getCollection(slug)
 if(!group)notFound()
 return <Collection group={group}/>
}
const product=productFor(kind,slug)
if(!product)notFound()
const url="/preview/"+kind+"/"+slug
if(kind==="templates"&&product.details)return <TemplateDetail product={product} details={product.details} url={url}/>
const related=products.filter(p=>p.slug!==slug)
return <section className="grid items-start gap-8 pt-3 xl:grid-cols-[minmax(0,1fr)_240px]">
<div className="min-w-0"><div className="flex gap-2 text-sm"><span className="capitalize text-muted-foreground">{kind} /</span>{product.title}</div>
<div className="my-10 grid gap-5 lg:grid-cols-2"><h1 className="text-3xl font-bold tracking-tight">{product.title}</h1><div><p className="text-sm leading-6 text-muted-foreground">{product.description}</p>
<a href={url} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-semibold"><ExternalLink size={16}/>Live Preview</a></div></div>
<div className="rounded-xl bg-muted p-2"><iframe className="h-[72vh] w-full rounded-lg border border-border" title={product.title} src={url}/></div></div>
<aside className="rounded-2xl border border-border p-5 text-sm xl:sticky xl:top-24">
<span className="text-xs text-muted-foreground">Ace UI · {product.access==="preview"?"Preview only":"Pro"}</span>
<h2 className="mt-2 font-semibold">Inside this {kind.slice(0,-1)}</h2><ul className="my-4 space-y-2 text-muted-foreground">{product.features.map(f=><li key={f}>{f}</li>)}</ul>
{related.map(p=><Link className="mt-2 block rounded-lg bg-brand p-3 text-center font-medium text-brand-foreground hover:bg-brand-highlight" key={p.slug} href={"/"+p.kind+"/"+p.slug}>{p.title} →</Link>)}</aside></section>
}