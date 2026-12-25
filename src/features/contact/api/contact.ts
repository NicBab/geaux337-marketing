import { apiUrl } from "@/config/auth";
import type { ContactInput } from "../contact.types";
export async function submitContact(input: ContactInput) {
  const response = await fetch(apiUrl.replace(/\/+$/, "") + "/api/v1/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "omit",
    body: JSON.stringify(input),
    cache: "no-store",
    signal: AbortSignal.timeout(15000),
  });
  if (response.status === 429)
    throw new Error("Too many messages. Please try again later.");
  if (response.status === 400 || response.status === 413)
    throw new Error("Please check your contact details and message.");
  if (response.status !== 202)
    throw new Error(
      "We couldn't confirm delivery. Please try again or email contact@geaux337.com.",
    );
  const result: { accepted?: boolean } = await response.json();
  if (result.accepted !== true)
    throw new Error("We couldn't confirm delivery.");
}
