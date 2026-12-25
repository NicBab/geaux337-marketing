import Image from "next/image";
export function Logo({
  className = "",
  src = "/favicon.png",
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
        width={64}
        height={64}
        alt=""
        className="size-[1.8em] shrink-0"
      />
      <span>
        Geaux<span className="text-accent">337</span>
      </span>
    </span>
  );
}
