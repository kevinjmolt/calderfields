import Link from "next/link";
import { MapPin, Phone, Mail, Globe } from "lucide-react";

const footerLinks = {
  golf: [
    { label: "The Course", href: "/course" },
    { label: "Membership", href: "/membership" },
    { label: "Visitor Information", href: "/visit" },
    { label: "Book Tee Time", href: "https://www.brsgolf.com/calderfields" },
  ],
  venue: [
    { label: "Clubhouse", href: "/clubhouse" },
    { label: "Weddings", href: "/weddings" },
    { label: "Conferences", href: "/conferences" },
    { label: "Log Cabins", href: "/accommodation" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Gallery", href: "/gallery" },
    { label: "News", href: "/news" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-primary-700 text-white">
      {/* Main footer content */}
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <h3 className="font-heading text-2xl font-bold mb-4">Calderfields</h3>
            <p className="text-white/80 mb-6 leading-relaxed">
              Golf & Country Club offering an exceptional 18-hole parkland course, 
              luxury accommodation, and outstanding facilities in the heart of the 
              West Midlands.
            </p>
            <div className="flex gap-4">
              <a
                href="https://www.facebook.com/Calderfields/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <span className="text-sm font-bold">f</span>
              </a>
              <a
                href="https://www.instagram.com/calderfields_golf_club/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <span className="text-sm font-bold">IG</span>
              </a>
              <a
                href="https://twitter.com/CalderfieldsGCC"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Twitter"
              >
                <span className="text-sm font-bold">X</span>
              </a>
            </div>
          </div>

          {/* Golf links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Golf</h4>
            <ul className="space-y-3">
              {footerLinks.golf.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Venue links */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">The Venue</h4>
            <ul className="space-y-3">
              {footerLinks.venue.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-white/80 hover:text-accent transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact info */}
          <div>
            <h4 className="font-heading text-lg font-semibold mb-4">Contact</h4>
            <ul className="space-y-4">
              <li>
                <a
                  href="https://maps.google.com/?q=Calderfields+Golf+Club+Aldridge+Road+Walsall+WS4+2JS"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/80 hover:text-accent transition-colors"
                >
                  <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
                  <span>
                    Aldridge Road<br />
                    Walsall<br />
                    WS4 2JS
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="tel:01922632243"
                  className="flex items-center gap-3 text-white/80 hover:text-accent transition-colors"
                >
                  <Phone className="w-5 h-5 flex-shrink-0" />
                  <span>01922 632243</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:info@calderfieldsgolfclub.co.uk"
                  className="flex items-center gap-3 text-white/80 hover:text-accent transition-colors"
                >
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <span>info@calderfieldsgolfclub.co.uk</span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/60 text-sm">
              &copy; {new Date().getFullYear()} Calderfields Golf & Country Club. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm text-white/60">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms & Conditions
              </Link>
              <span>
                Built by{" "}
                <a
                  href="https://355solutions.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-white transition-colors"
                >
                  355 Solutions
                </a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
