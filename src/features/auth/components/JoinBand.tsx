import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
export function JoinBand({
  title = "Your weekend is waiting.",
  sub = "Free to join. Takes 30 seconds. Good times guaranteed-ish.",
}: {
  title?: string;
  sub?: string;
}) {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 py-20 md:flex-row md:items-end">
        <div>
          <h2 className="font-display text-5xl leading-none uppercase md:text-7xl">
            {title}
          </h2>
          <p className="mt-4 font-serif text-xl italic opacity-85">{sub}</p>
        </div>
        <Button
          asChild
          className="group h-auto shrink-0 whitespace-normal rounded-full bg-accent px-7 py-4 text-base font-semibold text-accent-foreground shadow-lg hover:bg-accent/90 hover:text-accent-foreground"
        >
          <Link href="/register">
            Create your free account{" "}
            <ArrowUpRight className="size-5 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
