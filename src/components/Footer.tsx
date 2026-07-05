import Link from "next/link";
import { site } from "@/lib/site";
import { services } from "@/lib/services";

export function Footer() {
  return (
    <footer className="border-t border-ink-100 bg-ink-950 text-ink-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-horizon-600 font-bold text-white">
              SH
            </span>
            <span className="text-lg font-bold text-white">Sharp Horizons</span>
          </div>
          <p className="mt-4 text-sm leading-relaxed">
            {site.tagline} Managed IT for Australian small business, delivered
            remote-first from Melbourne.
          </p>
          <p className="mt-4 text-xs text-ink-500">
            ABN {site.abn} (placeholder)
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Services</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Resources</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/pricing" className="hover:text-white">Pricing</Link></li>
            <li><Link href="/quote" className="hover:text-white">Instant Quote</Link></li>
            <li><Link href="/guides/managed-it-pricing-australia" className="hover:text-white">Managed IT Pricing Guide</Link></li>
            <li><Link href="/guides/managed-it-vs-in-house" className="hover:text-white">Managed IT vs In-house</Link></li>
            <li><Link href="/guides/break-fix-vs-managed" className="hover:text-white">Break-fix vs Managed</Link></li>
            <li><Link href="/blog" className="hover:text-white">Blog</Link></li>
            <li><Link href="/locations" className="hover:text-white">Areas We Serve</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-white">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white">About</Link></li>
            <li><Link href="/contact" className="hover:text-white">Contact</Link></li>
            <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
          </ul>
          <p className="mt-6 text-sm">{site.email}</p>
          <p className="text-sm">{site.phone} (placeholder)</p>
        </div>
      </div>
      <div className="border-t border-ink-800">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <p>
            © {new Date().getFullYear()} {site.legalName}. All prices AUD ex GST unless stated.
          </p>
          <p>Melbourne, Australia. Remote-first, Australia-wide.</p>
        </div>
      </div>
    </footer>
  );
}
