import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  useScrollAnimation,
  fadeUpVariants,
  staggerContainer,
} from "@/hooks/useScrollAnimation";
import { TESTIMONIALS } from "@/constants/content";
import type { TestimonialsContent } from "@/types";

interface TestimonialsProps {
  content?: TestimonialsContent;
}

export default function Testimonials({
  content = TESTIMONIALS,
}: TestimonialsProps) {
  const { ref, controls } = useScrollAnimation();

  return (
    <section id="testimonials" className="bg-cream py-24 lg:py-32">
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
          className="mt-12 grid gap-6 md:grid-cols-3"
        >
          {content.testimonials.map((testimonial) => (
            <motion.div key={testimonial.name} variants={fadeUpVariants}>
              <Card className="h-full border-cream-dark bg-white transition-shadow duration-300 hover:shadow-lg">
                <CardContent className="flex h-full flex-col p-6">
                  {/* Stars */}
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonial.rating }).map(
                      (_, i) => (
                        <Star
                          key={i}
                          className="h-4 w-4 fill-amber text-amber"
                        />
                      )
                    )}
                  </div>

                  {/* Quote */}
                  <blockquote className="mt-4 flex-1 text-sm italic leading-relaxed text-text-muted">
                    &ldquo;{testimonial.quote}&rdquo;
                  </blockquote>

                  {/* Author */}
                  <div className="mt-6 flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>{testimonial.initials}</AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-sm font-semibold text-espresso">
                        {testimonial.name}
                      </p>
                      <p className="text-xs text-text-light">
                        {testimonial.label}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
