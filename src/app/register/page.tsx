import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { clerkConfigured } from "@/config/auth";
import { AuthEntry } from "@/features/auth/components/AuthEntry";
export const metadata = { title: "Join Geaux337", robots: { index: false } };
export default async function Page() {
  if (clerkConfigured && (await auth()).userId) redirect("/profile");
  return <AuthEntry mode="register" />;
}
