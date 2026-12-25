import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";
export function TextLink({
  to,
  children,
}: {
  to: string;
  children: ReactNode;
}) {
  return (
    <Link
      href={to}
      className="inline-flex items-center gap-1 border-b-2 border-accent pb-0.5 font-semibold"
    >
      {children}
      <ArrowUpRight className="size-4" />
    </Link>
  );
}
