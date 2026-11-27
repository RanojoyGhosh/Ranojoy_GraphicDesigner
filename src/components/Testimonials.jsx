import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { TESTIMONIALS } from "@/lib/data";
import { fadeUp, viewportOnce } from "@/lib/motion";

/**
 * Client testimonials — sits between "How we'll work" and the quote band.
 * Add real quotes to TESTIMONIALS in src/lib/data.js. The section stays hidden
 * until there is at least one, so it never shows empty or made-up content.
 */
export default function Testimonials() {
  if (!TESTIMONIALS.length) return null;

  return (
    <section className="testimonials-x" id="testimonials" aria-labelledby="testimonials-title">
      <div className="container-x">
        <motion.div
          className="section-head"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <p className="eyebrow">Kind words</p>
          <h2 id="testimonials-title" data-testid="testimonials-title">
            What clients <em className="serif-accent">say</em>
          </h2>
        </motion.div>

        <div className="testi-grid" data-testid="testimonials-grid">
          {TESTIMONIALS.map((t, i) => (
            <motion.figure
              className="testi-card"
              key={`${t.name}-${i}`}
              variants={fadeUp}
              initial="hidden"
              whileInView="show"
              viewport={viewportOnce}
              data-testid={`testimonial-card-${i + 1}`}
            >
              <div className="testi-top">
                <span className="testi-mark" aria-hidden="true">
                  <Quote size={16} />
                </span>
                {t.rating ? (
                  <span className="testi-stars" role="img" aria-label={`${t.rating} out of 5 stars`}>
                    {[1, 2, 3, 4, 5].map((n) => (
                      <Star key={n} size={15} className={n <= t.rating ? "on" : ""} aria-hidden="true" />
                    ))}
                  </span>
                ) : null}
              </div>
              <blockquote className="testi-quote">{t.quote}</blockquote>
              <figcaption className="testi-by">
                <span className="testi-name font-display">{t.name}</span>
                {t.role ? <span className="testi-role">{t.role}</span> : null}
                {t.project ? <span className="testi-project">{t.project}</span> : null}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
