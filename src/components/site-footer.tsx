import { Link } from "@tanstack/react-router";

export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-3 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>© 2026 Northwind Studio. A fictional design studio.</p>
        <nav aria-label="Footer" className="flex gap-5">
          <Link to="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <Link
            to="/about"
            className="transition-colors hover:text-foreground"
            activeOptions={{ exact: true }}
          >
            About
          </Link>
          <Link
            to="/contact"
            className="transition-colors hover:text-foreground"
            activeOptions={{ exact: true }}
          >
            Contact
          </Link>
        </nav>
      </div>
    </footer>
  );
}
