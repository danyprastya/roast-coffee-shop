import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  useScrollAnimation,
  fadeUpVariants,
} from "@/hooks/useScrollAnimation";
import { ABOUT } from "@/constants/content";
import type { AboutContent } from "@/types";

interface AboutProps {
  content?: AboutContent;
}

export default function About({ content = ABOUT }: AboutProps) {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="about" className="bg-cream-dark py-24 lg:py-32">
      <motion.div
        ref={ref}
        initial="hidden"
        animate={controls}
        variants={fadeUpVariants}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Left: Copy */}
          <div>
            <h2 className="font-display text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
              {content.headline}
            </h2>

            {content.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="mt-6 text-text-muted leading-relaxed"
              >
                {paragraph}
              </p>
            ))}

            {/* Stats row */}
            <div className="mt-8 flex items-center gap-6">
              {content.stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="font-display text-2xl font-bold text-espresso">
                      {stat.value}
                    </p>
                    <p className="text-xs font-medium uppercase tracking-widest text-text-light">
                      {stat.label}
                    </p>
                  </div>
                  {index < content.stats.length - 1 && (
                    <Separator orientation="vertical" className="h-10 bg-text-light/30" />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-6">
              <Badge>{content.badge}</Badge>
            </div>
          </div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={controls}
            variants={{
              hidden: { opacity: 0, x: 40 },
              visible: {
                opacity: 1,
                x: 0,
                transition: { duration: 0.7, delay: 0.2, ease: "easeOut" as const },
              },
            }}
          >
            <div className="overflow-hidden rounded-lg shadow-xl">
              <img
                src={content.imageUrl}
                alt={content.imageAlt}
                width={640}
                height={480}
                loading="lazy"
                className="h-[480px] w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
