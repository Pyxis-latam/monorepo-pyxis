"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { RevealOnScroll } from "./ui/RevealOnScroll";
import { SectionEyebrow } from "./ui/SectionEyebrow";
import { Emphasis } from "./ui/Emphasis";

/** The product in three steps, in the order a person goes through them. */
export function HowItWorks() {
  const { t } = useLanguage();

  return (
    <section id="how" className="mx-auto max-w-5xl px-6 py-28">
      <RevealOnScroll>
        <SectionEyebrow>{t.how.eyebrow}</SectionEyebrow>
        <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-pyxis-fg sm:text-5xl">
          {t.how.headlinePre} <Emphasis>{t.how.headlineEmphasis}</Emphasis>
        </h2>
        <ol className="mt-14 grid gap-10 md:grid-cols-3 md:gap-8">
          {t.how.steps.map((step, i) => (
            <li key={step.title} className="border-t border-pyxis-line pt-6">
              <span aria-hidden="true" className="font-serif-accent text-3xl italic text-pyxis-accent-soft">
                {i + 1}
              </span>
              <h3 className="font-display mt-3 text-xl font-semibold tracking-[-0.02em] text-pyxis-fg">{step.title}</h3>
              <p className="mt-3 leading-relaxed text-pyxis-fg/70">{step.body}</p>
            </li>
          ))}
        </ol>
      </RevealOnScroll>
    </section>
  );
}
