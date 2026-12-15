import { createFileRoute, Link } from "@tanstack/react-router";

const title = "Northwind Studio — Design studio for brands and products";
const description =
  "Northwind Studio designs brands, websites and digital products for teams that want to be remembered.";

export const Route = createFileRoute("/")({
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
  component: Index,
});

const features = [
  {
    number: "01",
    title: "Brand identity",
    text: "Names, logos and visual systems that hold together everywhere they appear.",
  },
  {
    number: "02",
    title: "Web design",
    text: "Fast, clear websites that say what you do and make the next step obvious.",
  },
  {
    number: "03",
    title: "Product design",
    text: "Interfaces people understand on the first try, tested with real users.",
  },
];

function Index() {
  return (
    <>
      <section className="mx-auto w-full max-w-5xl px-4 pt-16 pb-14 sm:px-6 sm:pt-28 sm:pb-24">
        <p className="text-sm font-medium tracking-widest text-primary uppercase">Design studio</p>
        <h1 className="mt-4 max-w-3xl text-4xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-6xl">
          Design that points your brand in the right direction.
        </h1>
        <p className="mt-5 max-w-xl text-lg text-muted-foreground">
          We design brands, websites and products for teams that want to be remembered.
        </p>
        <Link
          to="/contact"
          className="mt-8 inline-flex h-12 items-center justify-center rounded-md bg-primary px-6 text-base font-medium text-primary-foreground transition-opacity hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-hidden"
        >
          Contact us
        </Link>
      </section>

      <section
        aria-label="What we do"
        className="mx-auto grid w-full max-w-5xl gap-4 px-4 pb-20 sm:px-6 md:grid-cols-3"
      >
        {features.map((feature) => (
          <article key={feature.title} className="rounded-xl border border-border bg-card p-6">
            <p className="text-sm font-medium text-primary">{feature.number}</p>
            <h2 className="mt-3 text-lg font-semibold tracking-tight">{feature.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.text}</p>
          </article>
        ))}
      </section>
    </>
  );
}
