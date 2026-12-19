import type { Metadata } from "next";
import Image from "next/image";

import { QuoteBrief } from "@/components/studio/quote-brief";
import { ideas } from "@/components/studio/quote-options";

import styles from "./studio.module.css";

export const metadata: Metadata = {
  description: "Explore made-to-order custom merchandise and plan a TenSwags quote.",
  robots: { follow: false, index: false },
  title: "Custom merch, made to order",
};

const checkpoints = [
  {
    copy: "Set your quantity, destination and needed-by date before choosing the details.",
    label: "01 / Plan",
    title: "Start with the delivery date.",
  },
  {
    copy: "Confirm the exact styles and sizes, landed price and proof deadline with a supplier.",
    label: "02 / Check",
    title: "Verify the whole order.",
  },
  {
    copy: "Review artwork and delivery terms before any real order is placed.",
    label: "03 / Approve",
    title: "See the proof before paying.",
  },
];

export default function HomePage() {
  return (
    <div className={styles.studio}>
      <section aria-labelledby="studio-heading" className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>The custom merch studio</p>
          <h1 id="studio-heading">
            Good swag.
            <br />
            Great timing.
          </h1>
          <p className={styles.intro}>
            Custom merch people will actually wear. Start with when you need it, then plan what goes
            in the box.
          </p>
          <div className={styles.heroLinks}>
            <a className={styles.button} href="#quote">
              Plan my quote
            </a>
            <a className={styles.textLink} href="#ideas">
              Explore merch ideas
            </a>
          </div>
          <p className={styles.previewLabel}>Design preview · No orders or payments</p>
        </div>
        <figure className={styles.heroMedia}>
          <Image
            alt="Merch concept: a black T-shirt, cap, canvas tote, notebook and orange bottle"
            height={1024}
            preload
            sizes="100vw"
            src="/tenswags/merch-studio.webp"
            width={1536}
          />
          <figcaption>Illustrative concept, not supplier photography</figcaption>
        </figure>
      </section>
      <QuoteBrief />
      <section aria-labelledby="ideas-title" className={styles.ideas} id="ideas">
        <div className={styles.sectionHeading}>
          <div>
            <p className={styles.kicker}>Make it yours</p>
            <h2 id="ideas-title">Start with the occasion.</h2>
          </div>
          <p>Three starting points for a brief, not items available for checkout.</p>
        </div>
        <div className={styles.ideaGrid}>
          {ideas.map((idea, i) => (
            <article className={styles.idea} key={idea.value}>
              <div aria-hidden="true" className={styles.ideaArt} data-idea={idea.value}>
                <span>0{i + 1}</span>
              </div>
              <div className={styles.ideaCopy}>
                <p className={styles.kicker}>{idea.occasion}</p>
                <h3>{idea.label}</h3>
                <p>{idea.description}</p>
                <a className={styles.textLink} href="#quote">
                  Plan a quote
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section aria-labelledby="process-heading" className={styles.process}>
        <div className={styles.processInner}>
          <p className={styles.kicker}>How ordering would work</p>
          <h2 id="process-heading">Know what it takes to get there.</h2>
          <ol>
            {checkpoints.map((step) => (
              <li key={step.label}>
                <p className={styles.kicker}>{step.label}</p>
                <h3>{step.title}</h3>
                <p>{step.copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}
