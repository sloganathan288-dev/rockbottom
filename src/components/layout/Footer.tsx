import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { NAV, SITE, whatsappLink } from "@/data/site";
import { SERVICES } from "@/data/services";
import Logo from "@/components/ui/Logo";

export default async function Footer() {
  "use cache";
  const year = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo light markClass="h-10 w-10" textClass="text-lg" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
              A freelance digital creative agency building websites,
              e-commerce experiences and video content that make ideas rock.
            </p>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand px-4 py-2.5 text-sm font-semibold text-charcoal transition-colors hover:bg-brand-light"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              {SITE.whatsapp.display}
            </a>
          </div>

          {/* Services */}
          <nav aria-label="Services">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-light">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5">
              {SERVICES.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={`/services#${service.slug}`}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company">
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-light">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5">
              {NAV.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div>
            <h3 className="font-display text-sm font-semibold uppercase tracking-widest text-brand-light">
              Contact
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/60">
              <li>{SITE.location}</li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  WhatsApp: {SITE.whatsapp.display}
                </a>
              </li>
              {/* TODO(pending): business email not provided yet. */}
              {SITE.email ? (
                <li>
                  <a
                    href={`mailto:${SITE.email}`}
                    className="transition-colors hover:text-white"
                  >
                    {SITE.email}
                  </a>
                </li>
              ) : null}
              {/* TODO(pending): social media accounts not provided yet. */}
              {SITE.socials.length > 0 ? (
                <li className="flex flex-wrap gap-3 pt-1">
                  {SITE.socials.map((social) => (
                    <a
                      key={social.href}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-white"
                    >
                      {social.label}
                    </a>
                  ))}
                </li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {SITE.name}. All rights reserved.
          </p>
          <p>{SITE.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
