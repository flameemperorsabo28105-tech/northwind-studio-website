import { Link } from "@tanstack/react-router";

const linkClass =
  "rounded-md px-2.5 py-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:px-3";
const activeClass = "text-primary hover:text-primary";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-3 px-4 sm:h-16 sm:px-6">
        <Link to="/" className="flex min-w-0 items-center gap-2 font-semibold tracking-tight">
          <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-primary" />
          <span className="truncate">
            Northwind
            <span className="hidden text-muted-foreground min-[380px]:inline"> Studio</span>
          </span>
        </Link>
        <nav aria-label="Main" className="flex shrink-0 items-center">
          <Link
            to="/"
            className={linkClass}
            activeProps={{ className: activeClass }}
            activeOptions={{ exact: true }}
          >
            Home
          </Link>
          <Link
            to="/about"
            className={linkClass}
            activeProps={{ className: activeClass }}
            activeOptions={{ exact: true }}
          >
            About
          </Link>
          <Link
            to="/contact"
            className={linkClass}
            activeProps={{ className: activeClass }}
            activeOptions={{ exact: true }}
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
