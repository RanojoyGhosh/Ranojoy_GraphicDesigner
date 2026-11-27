import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Eye, PenTool, Target, MessagesSquare } from "lucide-react";
import { fadeUp, stagger, viewportOnce } from "@/lib/motion";

const WHY = [
  { icon: Eye, text: "Eye-catching, scroll-stopping visuals" },
  { icon: PenTool, text: "Clean, consistent branding" },
  { icon: Target, text: "Designs tailored to platform & audience" },
  { icon: MessagesSquare, text: "Fast, clear communication" },
];

export default function About() {
  const reduce = useReducedMotion();
  const photoRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: photoRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section className="about" id="about" aria-labelledby="about-title">
      <div className="container-x about-grid">
        <motion.div
          className="about-photo-wrap"
          ref={photoRef}
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.div className="about-photo" style={reduce ? undefined : { y }}>
            <img
              src={`${process.env.PUBLIC_URL}/assets/images/profile.webp`}
              alt="Ranojoy Ghosh, graphic designer"
              loading="lazy"
              width="760"
              height="1076"
              data-testid="about-photo"
            />
          </motion.div>
          <span className="about-photo-line" aria-hidden="true" />
        </motion.div>

        <motion.div
          className="about-copy"
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={viewportOnce}
        >
          <motion.p className="eyebrow" variants={fadeUp}>
            About me
          </motion.p>
          <motion.h2 className="font-display" id="about-title" variants={fadeUp} data-testid="about-title">
            Ideas in, <em className="serif-accent">impact</em> out.
          </motion.h2>
          <motion.p className="about-bio" variants={fadeUp} data-testid="about-bio">
            I love turning ideas into impactful visual experiences. I create
            creative, meaningful designs that help brands communicate with
            confidence. From branding and social media designs to digital
            creatives, I focus on combining creativity with purpose.
          </motion.p>

          <motion.ul className="why-list" variants={fadeUp} data-testid="why-list">
            {WHY.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={17} aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </motion.ul>

          <motion.p className="about-nudge" variants={fadeUp}>
            Got an idea waiting?{" "}
            <a
              href="#contact"
              className="u-draw"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector("#contact")?.scrollIntoView();
              }}
              data-testid="about-nudge-link"
            >
              Send it over
            </a>
            .
          </motion.p>

          {/* Stats block — fill in only with real numbers, then uncomment:
              Projects delivered: ... · Brands served: ... · Years designing: ... */}
        </motion.div>
      </div>

      <div className="container-x toolkit" aria-label="Design tools I use">
        <span className="eyebrow">Toolkit</span>
        <ul data-testid="toolkit-list">
          <li>Canva</li>
        </ul>
      </div>
    </section>
  );
}
