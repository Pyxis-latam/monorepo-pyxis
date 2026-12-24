"use client";

import { useLanguage } from "@/lib/i18n/LanguageContext";
import { RevealOnScroll } from "./ui/RevealOnScroll";
import { SectionEyebrow } from "./ui/SectionEyebrow";
import { Emphasis } from "./ui/Emphasis";
import { MailtoButton } from "./ui/MailtoButton";
import { LabsCase } from "./LabsCase";

export function Labs() {
  const { t } = useLanguage();

  return (
    <section id="labs" className="mx-auto max-w-5xl px-6 py-28">
      <RevealOnScroll>
        <SectionEyebrow>{t.labs.eyebrow}</SectionEyebrow>
        <h2 className="font-display mt-5 text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-pyxis-fg sm:text-5xl">
          {t.labs.headlinePre} <Emphasis>{t.labs.headlineEmphasis}</Emphasis>
        </h2>
        <p className="mt-7 max-w-[58ch] text-base leading-relaxed text-pyxis-fg/65 sm:text-lg">
          {t.labs.body}
        </p>
        <div className="mt-9">
          <MailtoButton
            email={t.footer.email}
            label={t.labs.cta}
            subject={t.contact.subject}
            variant="outline"
          />
        </div>
      </RevealOnScroll>

      <LabsCase />
    </section>
  );
}
