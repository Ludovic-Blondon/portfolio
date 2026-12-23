import Image from "next/image";

/** Portrait en vert phosphore : gris multiplié par `--primary`, puis lignes d'écran. */
export function Avatar() {
  return (
    <div className="border-border-strong bg-primary relative size-[92px] flex-none overflow-hidden border lg:size-[136px]">
      <Image
        src="/avatar-small.png"
        alt="Portrait illustré de Ludovic Blondon"
        width={320}
        height={320}
        sizes="(min-width: 1024px) 136px, 92px"
        loading="eager"
        className="size-full mix-blend-multiply contrast-115 grayscale"
      />
      <div
        className="absolute inset-0 bg-[repeating-linear-gradient(0deg,color-mix(in_srgb,var(--background)_32%,transparent)_0_1px,transparent_1px_3px)]"
        aria-hidden
      />
    </div>
  );
}
