import Link from "next/link";
import { ArtGallery } from "../_art/art-gallery";
export default function Experiments() {
  return (
    <>
      <Link
        className="mb-5 inline-block text-sm text-neutral-500 hover:text-current"
        href="/playground"
      >
        ← Code Playground
      </Link>
      <ArtGallery />
    </>
  );
}
