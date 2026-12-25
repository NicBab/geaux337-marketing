"use client";
import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { CONTACT_TOPICS } from "../contact.types";
import { submitContact } from "../api/contact";
export function ContactForm() {
  const [pending, setPending] = useState(false);
  const [status, setStatus] = useState<{
    kind: "error" | "success";
    message: string;
  } | null>(null);
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const topic = CONTACT_TOPICS.find((value) => value === data.get("topic"));
    if (!topic) {
      setStatus({ kind: "error", message: "Choose a valid topic." });
      return;
    }
    setPending(true);
    setStatus(null);
    try {
      await submitContact({
        name: String(data.get("name") ?? ""),
        email: String(data.get("email") ?? ""),
        topic,
        message: String(data.get("message") ?? ""),
        website: String(data.get("website") ?? ""),
      });
      form.reset();
      setStatus({
        kind: "success",
        message: "Thank you! Your message has been submitted.",
      });
    } catch (error) {
      setStatus({
        kind: "error",
        message:
          error instanceof Error
            ? error.message
            : "Unable to submit your message.",
      });
    } finally {
      setPending(false);
    }
  }
  return (
    <form
      className="rounded-[2rem] border border-border bg-card p-6 shadow-xl shadow-ink/5 sm:p-10"
      onSubmit={send}
    >
      <div className="hidden" aria-hidden="true">
        <label>
          Leave blank
          <input tabIndex={-1} autoComplete="off" name="website" />
        </label>
      </div>
      <div className="mb-5 flex size-12 items-center justify-center rounded-full bg-accent/20 text-primary">
        <Mail className="size-5" aria-hidden />
      </div>
      <h2 className="font-display text-3xl uppercase">Start a conversation.</h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="grid gap-2 text-sm font-semibold">
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            maxLength={120}
            className="min-w-0 rounded-2xl border border-input bg-background px-4 py-3.5 font-normal transition focus:border-primary focus:outline-2 focus:outline-ring"
          />
        </label>
        <label className="grid gap-2 text-sm font-semibold">
          Your email
          <input
            required
            type="email"
            name="email"
            autoComplete="email"
            maxLength={254}
            className="min-w-0 rounded-2xl border border-input bg-background px-4 py-3.5 font-normal transition focus:border-primary focus:outline-2 focus:outline-ring"
          />
        </label>
      </div>
      <label className="mt-5 grid gap-2 text-sm font-semibold">
        What&apos;s on your mind?
        <select
          name="topic"
          className="min-w-0 rounded-2xl border border-input bg-background px-4 py-3.5 font-normal transition focus:border-primary focus:outline-2 focus:outline-ring"
        >
          {CONTACT_TOPICS.map((topic) => (
            <option key={topic}>{topic}</option>
          ))}
        </select>
      </label>
      <label className="mt-5 grid gap-2 text-sm font-semibold">
        Your message
        <textarea
          required
          name="message"
          rows={5}
          maxLength={3000}
          className="min-w-0 resize-y rounded-2xl border border-input bg-background px-4 py-3.5 font-normal transition focus:border-primary focus:outline-2 focus:outline-ring"
        />
      </label>
      <Button
        type="submit"
        disabled={pending}
        size="lg"
        className="mt-6 h-auto min-h-12 w-full whitespace-normal px-6 py-3.5 sm:w-auto"
      >
        {pending ? "Sending…" : "Send message"} <ArrowUpRight />
      </Button>
      <p className="mt-4 text-sm text-muted-foreground">
        We’ll use your email to reply to your inquiry.
      </p>
      {status && (
        <p
          role={status.kind === "error" ? "alert" : "status"}
          className={`mt-4 text-sm font-semibold ${status.kind === "error" ? "text-destructive" : "text-primary"}`}
        >
          {status.message}
        </p>
      )}
    </form>
  );
}
