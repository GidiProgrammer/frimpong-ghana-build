import { createClient } from "@sanity/client";
import imageUrlBuilder from "@sanity/image-url";

export const sanityClient = createClient({
  projectId: "hepuobfk",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: true,
});

type SanityImageSource = Parameters<ReturnType<typeof imageUrlBuilder>["image"]>[0];

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export function imgSrc(source: SanityImageSource | null | undefined, w = 1200, h?: number) {
  if (!source) return "/placeholder.svg";
  let b = urlFor(source).width(w).auto("format").quality(80);
  if (h) b = b.height(h).fit("crop");
  return b.url();
}