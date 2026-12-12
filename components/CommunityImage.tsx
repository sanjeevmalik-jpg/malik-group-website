import Image from "next/image";
import type { Community } from "@/lib/communities";

export function CommunityImage({
  community,
  sizes = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  imageClassName = "",
}: {
  community: Community;
  sizes?: string;
  imageClassName?: string;
}) {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
      <Image
        src={`/communities/${community.slug}.jpg`}
        alt={community.photo.alt}
        fill
        sizes={sizes}
        className={`object-cover ${imageClassName}`}
      />
    </div>
  );
}
