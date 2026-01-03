import { Link } from "wouter";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/">
          <span className="text-xl font-bold tracking-tight italic text-[var(--color-primary)] cursor-pointer">
            CareerLift
          </span>
        </Link>

        <div className="hidden md:flex gap-6 text-sm font-medium text-[var(--color-text-muted)]">
          <a className="hover:text-[var(--color-primary)] cursor-pointer">Dashboard</a>
          <a className="hover:text-[var(--color-primary)] cursor-pointer">Jobs</a>
          <a className="hover:text-[var(--color-primary)] cursor-pointer">Applications</a>
        </div>
      </div>
    </nav>
  );
}
