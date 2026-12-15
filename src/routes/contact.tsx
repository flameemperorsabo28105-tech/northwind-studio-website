import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const title = "Contact — Northwind Studio";
const description = "Tell Northwind Studio about your project and say hello.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  // Demo form: nothing is sent or stored, it only shows the thank-you message.
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <div className="mx-auto w-full max-w-xl px-4 pt-14 pb-20 sm:px-6 sm:pt-24">
      <p className="text-sm font-medium tracking-widest text-primary uppercase">Contact</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">Say hello.</h1>
      <p className="mt-4 text-lg text-muted-foreground">Tell us a little about your project.</p>

      {sent ? (
        <div role="status" className="mt-10 rounded-xl border border-border bg-card p-8">
          <p className="text-2xl font-semibold tracking-tight text-primary">Thanks!</p>
          <p className="mt-2 text-muted-foreground">
            This is a demo form, so your message was not sent anywhere.
          </p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-10 space-y-5">
          <div className="space-y-2">
            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              required
              maxLength={100}
              className="h-11"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={255}
              className="h-11"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="message">Message</Label>
            <Textarea id="message" name="message" required maxLength={1000} rows={5} />
          </div>
          <button
            type="submit"
            className="inline-flex h-12 w-full items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-hidden sm:w-auto"
          >
            Send message
          </button>
        </form>
      )}
    </div>
  );
}
