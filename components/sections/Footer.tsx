import Link from "next/link";
import { ExternalLink, Mail } from "lucide-react";
import { navLinks } from "@/data/nav";
import { SITE } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-10 md:grid-cols-3">
          {/* Brand */}
          <div>
            <p
              className="text-lg font-bold text-primary"
              style={{ fontFamily: "var(--font-space-grotesk)" }}
            >
              {SITE.name}
            </p>
            <p className="mt-2 text-sm text-muted-foreground">{SITE.tagline}</p>
            <p className="mt-1 text-xs text-muted-foreground">{SITE.location}</p>
          </div>

          {/* Navigation */}
          <nav>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Connect */}
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-muted-foreground">
              Connect
            </p>
            <div className="flex flex-col gap-3">
              {[
                { href: SITE.github, label: "GitHub" },
                { href: SITE.linkedin, label: "LinkedIn" },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
                >
                  <ExternalLink size={13} /> {s.label}
                </Link>
              ))}
              <Link
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
              >
                <Mail size={13} /> {SITE.email}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center gap-2 border-t border-border pt-8 md:flex-row md:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} {SITE.name}. Built with Next.js & Tailwind CSS.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            <span className="text-primary">{"<"}</span>
            Turning data into insights
            <span className="text-primary">{" />"}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
