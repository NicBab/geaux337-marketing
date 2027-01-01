import Image from "next/image";
import { img } from "@/config/site-images";
import styles from "./Marquee.module.css";

export function Marquee() {
  return (
    <section
      aria-label="Good times across Acadiana"
      className={`bg-cta py-4 text-white ${styles.banner}`}
    >
      <div
        data-testid="yellow-banner-track"
        className={`font-display text-2xl whitespace-nowrap uppercase ${styles.track}`}
        aria-hidden
      >
        {Array.from({ length: 2 }, (_, k) => (
          <div key={k} className={styles.group}>
            {[
              "Zydeco",
              "Crawfish boils",
              "Festivals",
              "Dance halls",
              "Bayou paddles",
              "Makers markets",
              "Game days",
              "Late nights",
            ].map((word) => (
              <span
                key={word}
                className="inline-flex shrink-0 items-center gap-8 pr-8"
              >
                {word}
                <Image
                  src={img.logo}
                  alt=""
                  width={28}
                  height={28}
                  className="size-7 shrink-0 object-contain brightness-0 invert"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
