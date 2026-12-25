"use client";
import Link from "next/link";
import { useUser } from "@clerk/nextjs";
import { clerkConfigured } from "@/config/auth";

const linkStyle =
  "rounded-full border border-ink-foreground/30 px-4 py-2 text-center text-sm font-semibold";
function GuestLinks() {
  return (
    <>
      <Link href="/login" className={linkStyle}>
        Log in
      </Link>
      <Link
        href="/register"
        className="rounded-full bg-accent px-4 py-2 text-center text-sm font-semibold text-accent-foreground"
      >
        Join free
      </Link>
    </>
  );
}
function ConnectedLinks() {
  const { isLoaded, isSignedIn, user } = useUser();
  if (!isLoaded)
    return (
      <span className="text-sm" role="status">
        Loading account…
      </span>
    );
  if (!isSignedIn) return <GuestLinks />;
  return (
    <>
      <Link href="/saved" className={linkStyle}>
        Saved
      </Link>
      <Link
        href="/profile"
        className="max-w-36 truncate rounded-full bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground"
      >
        {user?.firstName || user?.username || "Profile"}
      </Link>
    </>
  );
}
export function HeaderAccount() {
  return clerkConfigured ? <ConnectedLinks /> : <GuestLinks />;
}
