import {collections,getCollection} from "@/lib/blocks"
import {Collection} from "@/components/blocks/collection"
import {redirect} from "next/navigation"
import {TemplateDetail} from "@/components/store/template-detail"
import Link from "next/link"
import {notFound} from "next/navigation"
import {products,productFor} from "@/lib/products"
import {ExternalLink} from "lucide-react"
export function generateStaticParams(){return [...products.map(({kind,slug})=>({kind,slug})),...collections.map(c=>({kind:"blocks",slug:c.slug}))]}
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
<div className="min-w-0"><div className="flex gap-2 text-sm"><span className="capitalize text-neutral-500">{kind} /</span>{product.title}</div>
<div className="my-10 grid gap-5 lg:grid-cols-2"><h1 className="text-3xl font-bold tracking-tight">{product.title}</h1><div><p className="text-sm leading-6 text-neutral-600 dark:text-neutral-400">{product.description}</p>
<a href={url} target="_blank" rel="noopener" className="mt-5 inline-flex items-center gap-2 rounded-xl border border-neutral-200 bg-neutral-100 px-4 py-3 text-sm font-semibold dark:border-neutral-700 dark:bg-neutral-900"><ExternalLink size={16}/>Live Preview</a></div></div>
<div className="rounded-xl bg-neutral-200 p-2 dark:bg-neutral-900"><iframe className="h-[72vh] w-full rounded-lg border border-neutral-200 dark:border-neutral-800" title={product.title} src={url}/></div></div>
<aside className="rounded-2xl border border-neutral-200 p-5 text-sm xl:sticky xl:top-24 dark:border-neutral-800">
<span className="text-xs text-neutral-500">Ace UI · {product.access==="preview"?"Preview only":"Pro"}</span>
<h2 className="mt-2 font-semibold">Inside this {kind.slice(0,-1)}</h2><ul className="my-4 space-y-2 text-neutral-500 dark:text-neutral-400">{product.features.map(f=><li key={f}>{f}</li>)}</ul>
{related.map(p=><Link className="mt-2 block rounded-lg bg-blue-600 p-3 text-center font-medium text-white hover:bg-blue-500" key={p.slug} href={"/"+p.kind+"/"+p.slug}>{p.title} →</Link>)}</aside></section>
}