import type { ReactNode } from "react";
export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto min-h-[70vh] max-w-3xl px-4 pt-24 pb-16">
      {children}
    </div>
  );
}
