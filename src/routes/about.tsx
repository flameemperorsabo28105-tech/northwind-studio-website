import { createFileRoute } from "@tanstack/react-router";

const title = "About — Northwind Studio";
const description =
  "Meet Northwind Studio: a three-person design team working closely with a few clients at a time.";

export const Route = createFileRoute("/about")({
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
  component: About,
});

const team = [
  { name: "Maya Lindqvist", role: "Creative Director", color: "bg-avatar-1" },
  { name: "Jonas Reyes", role: "Lead Designer", color: "bg-avatar-2" },
  { name: "Priya Anand", role: "Design Engineer", color: "bg-avatar-3" },
];

function About() {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 pt-14 pb-20 sm:px-6 sm:pt-24">
      <p className="text-sm font-medium tracking-widest text-primary uppercase">About</p>
      <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
        A small studio, on purpose.
      </h1>
      <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
        Northwind Studio is a three-person design team founded in 2019. We take on a handful of
        projects each year so every client works directly with the people doing the work. We care
        about clear thinking, honest timelines and details that hold up over time.
      </p>

      <h2 className="mt-14 text-xl font-semibold tracking-tight">The team</h2>
      <ul className="mt-5 grid gap-4 sm:grid-cols-3">
        {team.map((person) => (
          <li
            key={person.name}
            className="flex items-center gap-4 rounded-xl border border-border bg-card p-5 sm:flex-col sm:items-start"
          >
            <span aria-hidden="true" className={`size-14 shrink-0 rounded-full ${person.color}`} />
            <div className="min-w-0">
              <p className="font-medium">{person.name}</p>
              <p className="text-sm text-muted-foreground">{person.role}</p>
            </div>
          </li>
        ))}
        THIS_IS_AN_INTENTIONAL_TEST_ERROR
      </ul>
    </div>
  );
}
