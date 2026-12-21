import {redirect} from "next/navigation"
import {products} from "@/lib/products"
export default function Collection(){redirect("/templates/"+products.find(p=>p.kind==="templates")!.slug)}