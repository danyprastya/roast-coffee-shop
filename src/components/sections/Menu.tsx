import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  useScrollAnimation,
  fadeUpVariants,
  staggerContainer,
} from "@/hooks/useScrollAnimation";
import { MENU } from "@/constants/content";
import type { MenuContent } from "@/types";

interface MenuProps {
  content?: MenuContent;
}

export default function MenuSection({ content = MENU }: MenuProps) {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="menu" className="bg-cream py-24 lg:py-32">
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
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {content.items.map((item) => (
            <motion.div key={item.name} variants={fadeUpVariants}>
              <Card className="group h-full overflow-hidden border-cream-dark transition-all duration-300 hover:border-amber hover:shadow-lg hover:scale-[1.02]">
                <div className="relative overflow-hidden">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    width={400}
                    height={240}
                    loading="lazy"
                    className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-3 right-3">
                    <Badge variant="default" className="bg-amber/90 text-white border-0 backdrop-blur-sm">
                      {item.category}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-5">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-lg font-semibold text-espresso">
                      {item.name}
                    </h3>
                    <span className="shrink-0 font-display text-lg font-bold text-amber">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-text-muted">
                    {item.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          animate={controls}
          variants={fadeUpVariants}
          className="mt-12 text-center"
        >
          <Button variant="outline" size="lg">
            {content.ctaText}
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
