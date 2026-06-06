import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { HERO } from "@/constants/content";
import type { HeroContent } from "@/types";

interface HeroProps {
  content?: HeroContent;
}

export default function Hero({ content = HERO }: HeroProps) {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden bg-cream"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 1px 1px, var(--color-espresso) 1px, transparent 0)`,
        backgroundSize: '40px 40px',
      }} />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-32 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Copy */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
          >
            <motion.h1
              className="font-display text-5xl font-bold leading-tight tracking-tight text-espresso sm:text-6xl lg:text-7xl"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" as const }}
            >
              {content.headline}
            </motion.h1>

            <motion.p
              className="mt-6 max-w-lg text-lg leading-relaxed text-text-muted"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" as const }}
            >
              {content.subheadline}
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" as const }}
            >
              <Button
                size="lg"
                onClick={() =>
                  document
                    .querySelector("#menu")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {content.ctaPrimary}
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  document
                    .querySelector("#visit-us")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
              >
                {content.ctaSecondary}
              </Button>
            </motion.div>

            <motion.div
              className="mt-8 flex flex-wrap gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55, ease: "easeOut" as const }}
            >
              {content.stats.map((stat) => (
                <Badge key={stat} variant="secondary">
                  {stat}
                </Badge>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Image Card */}
          <motion.div
            className="hidden justify-center lg:flex"
            initial={{ opacity: 0, scale: 0.9, rotate: 0 }}
            animate={{ opacity: 1, scale: 1, rotate: 3 }}
            transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" as const }}
          >
            <div className="relative">
              <Card className="overflow-hidden border-0 shadow-2xl">
                <img
                  src={content.imageUrl}
                  alt={content.imageAlt}
                  width={480}
                  height={560}
                  loading="eager"
                  className="h-[560px] w-[480px] object-cover"
                />
              </Card>
              {/* Rating badge overlay */}
              <motion.div
                className="absolute -bottom-4 -left-4 rounded-lg bg-white px-4 py-2 shadow-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" as const }}
              >
                <span className="text-sm font-medium text-amber">
                  {content.rating}
                </span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" as const }}
      >
        <ChevronDown className="h-6 w-6 text-text-light" />
      </motion.div>
    </section>
  );
}
