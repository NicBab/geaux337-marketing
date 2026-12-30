import Image from "next/image";
export function Logo({
  className = "",
  src = "/marketing/acadiana-transparent-logo.png",
}: {
  className?: string;
  src?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 font-display text-2xl tracking-wide uppercase ${className}`}
    >
      <Image
        src={src}
        width={256}
        height={256}
        alt=""
        className="size-[1.8em] shrink-0 object-contain"
      />
      <span>
        Geaux<span className="text-accent">337</span>
      </span>
    </span>
  );
}
