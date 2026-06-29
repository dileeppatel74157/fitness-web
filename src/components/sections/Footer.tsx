import { brand } from "@/lib/data";
import { Instagram, Mail, MapPin, Phone, Clock } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/5 bg-ink py-16">
      <div className="shell">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="mb-4 flex flex-col leading-none">
              <span className="font-display text-3xl font-semibold text-white">
                {brand.name}
              </span>
              <span className="eyebrow -mt-1 text-[0.6rem]">{brand.tagline}</span>
            </div>
            <p className="text-sm leading-relaxed text-white/60">
              Where luxury meets performance. A members-only club for athletes
              who demand excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 font-jakarta text-xs font-semibold uppercase tracking-wide text-gold/90">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              {["About", "Programs", "Coaches", "Facilities", "Membership"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-white/60 transition-colors hover:text-gold"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-jakarta text-xs font-semibold uppercase tracking-wide text-gold/90">
              Contact
            </h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-3 text-white/60">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
                {brand.phone}
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
                {brand.email}
              </li>
              <li className="flex items-start gap-3 text-white/60">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
                {brand.address}
              </li>
            </ul>
          </div>

          {/* Hours & Social */}
          <div>
            <h4 className="mb-4 font-jakarta text-xs font-semibold uppercase tracking-wide text-gold/90">
              Opening Hours
            </h4>
            <div className="mb-6 flex items-start gap-3 text-sm text-white/60">
              <Clock className="mt-0.5 h-4 w-4 flex-shrink-0" strokeWidth={1.8} />
              <div>
                <p>24/7 Member Access</p>
                <p className="text-xs text-white/40">
                  Concierge: 5:00 – 23:00
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <a
                href={brand.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/20 text-white/60 transition-all hover:border-gold/50 hover:text-gold"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.8} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="gold-hairline my-10" />
        <div className="flex flex-col items-center justify-between gap-4 text-xs text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Aurum Athletics. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="transition-colors hover:text-gold">
              Privacy Policy
            </a>
            <a href="#" className="transition-colors hover:text-gold">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
