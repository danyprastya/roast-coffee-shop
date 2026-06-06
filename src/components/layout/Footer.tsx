const Instagram = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const Facebook = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const Twitter = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

import { Separator } from "@/components/ui/separator";
import { FOOTER, BUSINESS } from "@/constants/content";
import type { FooterContent } from "@/types";

const socialIcons: Record<string, React.ComponentType<React.SVGProps<SVGSVGElement>>> = {
  Instagram,
  Facebook,
  Twitter,
};

interface FooterProps {
  content?: FooterContent;
}

export default function Footer({ content = FOOTER }: FooterProps) {
  return (
    <footer id="footer" className="bg-roast text-cream/80">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h3 className="font-display text-2xl font-bold text-cream">
              {content.brand}
            </h3>
            <p className="mt-2 text-sm italic text-cream/60">
              {content.tagline}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-cream/50">
              {BUSINESS.location}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4 text-xs font-medium uppercase tracking-widest text-cream/40">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {content.quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream/70 transition-colors duration-200 hover:text-amber-light"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .querySelector(link.href)
                        ?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="mb-4 text-xs font-medium uppercase tracking-widest text-cream/40">
              Connect
            </h4>
            <div className="flex gap-4">
              {content.socialLinks.map((social) => {
                const Icon = socialIcons[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-cream/10 text-cream/70 transition-all duration-200 hover:bg-amber hover:text-white"
                    aria-label={`Follow us on ${social.platform}`}
                  >
                    {Icon && <Icon className="h-5 w-5" />}
                  </a>
                );
              })}
            </div>
            <p className="mt-6 text-sm text-cream/50">
              {BUSINESS.email}
              <br />
              {BUSINESS.phone}
            </p>
          </div>
        </div>

        <Separator className="my-8 bg-cream/10" />

        <div className="flex flex-col items-center justify-between gap-2 text-center text-xs text-cream/40 sm:flex-row sm:text-left">
          <p>{content.copyright}</p>
          <p>{content.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
