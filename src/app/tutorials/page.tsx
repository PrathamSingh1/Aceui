import { redirect } from "next/navigation";
import { tutorials } from "@/lib/tutorials";
export default function Tutorials() {
  redirect("/tutorials/" + tutorials[0].slug);
}
