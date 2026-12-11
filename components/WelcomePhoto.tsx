import Image from "next/image";

export function WelcomePhoto({
  src,
  alt,
  objectPosition,
}: {
  src: string;
  alt: string;
  objectPosition: string;
}) {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-sand shadow-sm">
      <div className="relative aspect-video w-full">
        <Image
          src={src}
          alt={alt}
          fill
          preload
          sizes="(min-width: 1024px) 540px, 100vw"
          className="object-cover"
          style={{ objectPosition }}
        />
      </div>
    </div>
  );
}
