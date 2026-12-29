"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { PARRILLA_URL } from "@/lib/parrilla";
import { RevealOnScroll } from "./ui/RevealOnScroll";
import { SectionEyebrow } from "./ui/SectionEyebrow";
import { Emphasis } from "./ui/Emphasis";
import { ExternalButton } from "./ui/ExternalButton";

/**
 * The two plans. The figures are the ones Tu Parrilla shows in «Tu plan»
 * (https://tu-parrilla.cl/docs/ui/tu-cuenta.md): if they change there, change them here.
 */
export function Plans() {
  const { t } = useLanguage();

  return (
    <section id="plans" className="mx-auto max-w-5xl px-6 py-28">
      <RevealOnScroll>
        <SectionEyebrow>{t.plans.eyebrow}</SectionEyebrow>
        <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-pyxis-fg sm:text-5xl">
          {t.plans.headlinePre} <Emphasis>{t.plans.headlineEmphasis}</Emphasis>
        </h2>
        <div className="mt-14 grid gap-6 md:grid-cols-2">
          {t.plans.items.map((plan) => (
            <article key={plan.name} className="rounded-[22px] border border-pyxis-line bg-pyxis-panel/70 p-8 sm:p-10">
              <h3 className="font-display text-xl font-semibold text-pyxis-fg">{plan.name}</h3>
              <p className="mt-4 flex flex-wrap items-baseline gap-x-2">
                <span className="font-display text-4xl font-semibold tracking-[-0.03em] text-pyxis-fg">{plan.price}</span>
                <span className="text-sm text-pyxis-fg/60">{plan.period}</span>
              </p>
              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="border-t border-pyxis-line pt-3 text-pyxis-fg/80">
                    {feature}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-start gap-4">
          <ExternalButton href={PARRILLA_URL} label={t.plans.cta} />
          <p className="max-w-[58ch] text-sm leading-relaxed text-pyxis-fg/60">{t.plans.note}</p>
        </div>
      </RevealOnScroll>
    </section>
  );
}
