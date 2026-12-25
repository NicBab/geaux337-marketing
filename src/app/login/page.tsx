import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { clerkConfigured } from "@/config/auth";
import { AuthEntry } from "@/features/auth/components/AuthEntry";
export const metadata = { title: "Log in", robots: { index: false } };
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ activate?: string }>;
}) {
  const activate = (await searchParams).activate === "1";
  if (clerkConfigured && (await auth()).userId)
    redirect(activate ? "/organizer/activate" : "/profile");
  return <AuthEntry mode="login" activate={activate} />;
}
