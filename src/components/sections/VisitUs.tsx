import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  useScrollAnimation,
  fadeUpVariants,
} from "@/hooks/useScrollAnimation";
import { VISIT_US } from "@/constants/content";
import type { VisitUsContent } from "@/types";

interface VisitUsProps {
  content?: VisitUsContent;
}

export default function VisitUs({ content = VISIT_US }: VisitUsProps) {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="visit-us" className="bg-cream-dark py-24 lg:py-32">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={fadeUpVariants}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-center font-display text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
          {content.headline}
        </h2>

        <div className="mt-12 grid gap-12 lg:grid-cols-2">
          {/* Left: Info */}
          <div className="space-y-8">
            {/* Address */}
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber/10">
                <MapPin className="h-5 w-5 text-amber" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-text-light">
                  Address
                </p>
                <p className="mt-1 text-text-primary">{content.address}</p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber/10">
                <Phone className="h-5 w-5 text-amber" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-text-light">
                  Phone
                </p>
                <a
                  href={`tel:${content.phone}`}
                  className="mt-1 block text-text-primary transition-colors hover:text-amber"
                >
                  {content.phone}
                </a>
              </div>
            </div>

            {/* Email */}
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber/10">
                <Mail className="h-5 w-5 text-amber" />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-text-light">
                  Email
                </p>
                <a
                  href={`mailto:${content.email}`}
                  className="mt-1 block text-text-primary transition-colors hover:text-amber"
                >
                  {content.email}
                </a>
              </div>
            </div>

            {/* Hours */}
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-text-light">
                Hours
              </p>
              <table className="mt-2">
                <tbody>
                  {content.hours.map((row) => (
                    <tr key={row.day}>
                      <td className="pr-6 py-1 text-sm text-text-muted">
                        {row.day}
                      </td>
                      <td className="py-1 text-sm font-medium text-espresso">
                        {row.time}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Button
              size="lg"
              asChild
            >
              <a
                href={content.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.ctaText}
              </a>
            </Button>
          </div>

          {/* Right: Map Placeholder */}
          <div className="flex items-center justify-center rounded-lg border-2 border-dashed border-text-light/30 bg-cream p-12">
            <div className="text-center">
              <Map className="mx-auto h-12 w-12 text-text-light/50" />
              <p className="mt-4 text-sm text-text-light">Map Placeholder</p>
              <p className="mt-1 text-xs text-text-light/60">
                In production, this embeds a Google Maps view
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
