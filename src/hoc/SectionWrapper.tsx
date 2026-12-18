import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../constants/styles";

interface Props {
  Component: React.ElementType;
  idName: string;
}

/**
 * Section shell with a one-time scroll reveal for child motion variants.
 * IntersectionObserver + scroll fallback guarantee content is never left
 * hidden (the earlier blank-on-mobile issue).
 */
const SectionWrapper = (
  Component: Props["Component"],
  idName: Props["idName"]
) =>
  function HOC() {
    const ref = useRef<HTMLElement>(null);
    const [shown, setShown] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;
      if (typeof IntersectionObserver === "undefined") {
        setShown(true);
        return;
      }
      const check = () => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
          setShown(true);
          cleanup();
        }
      };
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            setShown(true);
            cleanup();
          }
        },
        { threshold: 0.02, rootMargin: "0px 0px -8% 0px" }
      );
      const cleanup = () => {
        io.disconnect();
        window.removeEventListener("scroll", check);
      };
      io.observe(el);
      window.addEventListener("scroll", check, { passive: true });
      check();
      return cleanup;
    }, []);

    return (
      <motion.section
        ref={ref}
        initial="hidden"
        animate={shown ? "show" : "hidden"}
        className={`${styles.padding} relative z-0 mx-auto max-w-7xl`}
        id={idName}
      >
        <span className="hash-span">&nbsp;</span>

        <Component />
      </motion.section>
    );
  };

export default SectionWrapper;
