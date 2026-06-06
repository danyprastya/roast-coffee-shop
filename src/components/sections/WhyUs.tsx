import { motion } from "framer-motion";
import { Leaf, Flame, Laptop, Sparkles, type LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
  useScrollAnimation,
  fadeUpVariants,
  staggerContainer,
} from "@/hooks/useScrollAnimation";
import { WHY_US } from "@/constants/content";
import type { WhyUsContent } from "@/types";

const iconMap: Record<string, LucideIcon> = {
  Leaf,
  Flame,
  Laptop,
  Sparkles,
};

interface WhyUsProps {
  content?: WhyUsContent;
}

export default function WhyUs({ content = WHY_US }: WhyUsProps) {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="why-us" className="bg-cream-dark py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial="hidden"
          animate={controls}
          variants={fadeUpVariants}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-semibold text-espresso sm:text-4xl lg:text-5xl">
            {content.headline}
          </h2>
        </motion.div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={staggerContainer}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {content.features.map((feature) => {
            const Icon = iconMap[feature.icon];
            return (
              <motion.div key={feature.title} variants={fadeUpVariants}>
                <Card className="group h-full border-cream bg-white/80 text-center transition-all duration-300 hover:border-amber/30 hover:shadow-lg">
                  <CardContent className="flex flex-col items-center p-8">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-amber/10 transition-colors duration-300 group-hover:bg-amber/20">
                      {Icon && (
                        <Icon className="h-8 w-8 text-amber transition-transform duration-300 group-hover:scale-110" />
                      )}
                    </div>
                    <h3 className="mt-6 font-display text-lg font-semibold text-espresso">
                      {feature.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-text-muted">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
