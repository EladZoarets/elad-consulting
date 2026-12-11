import { LocaleText } from "@/components/MixedText";
import Booking from "@/components/Booking";
import EmailButton from "@/components/ui/EmailButton";
import { Portrait } from "@/components/site/portrait";
import { CatalogRows } from "@/components/site/CatalogRows";
import { Lines } from "@/components/site/Lines";
import { Trace } from "@/components/site/Trace";
import { getLab } from "@/lib/lab/catalog";
import { stageColors } from "@/lib/site/paths";
import type { Locale } from "@/lib/i18n";

export function HomeView({ locale }: { locale: Locale }) {
  const copy = getLab(locale);
  const headline = locale === "he" ? ["בניתי מוצר AI", "שאף אחד לא היה צריך."] : ["I built an AI product", "nobody needed."];
  const sub = locale === "he" ? copy.deckA : copy.deckA;
  const methodTitle = locale === "he" ? "איך אני עובד עם צוות" : "How I work with a team";
  const method = locale === "he"
    ? [
        "אני לא מתחיל מכלי. אני יושב עם הצוות, בוחר מדד אחד שאפשר להסביר במשפט, ורואה איפה הזמן באמת הולך.",
        "אחר כך אנחנו כותבים Workflow אחד למשימה חוזרת: Spec, Plan, ואישור של אדם לפני שנכתב קוד. ה-Agents רצים רק אחרי האישור.",
        "ההצלחה נמדדת על הצוות. אם הקצב, האיכות או העלות לא זזים, הכלי לא שינה כלום.",
      ]
    : [
        "I don't start with a tool. I sit with the team, pick one measure that fits in a sentence, and see where the time actually goes.",
        "Then we write one workflow for a recurring task: a spec, a plan, and a person's approval before any code is written. Agents run only after that approval.",
        "Success is measured on the team. If speed, quality, or cost do not move, the tool changed nothing.",
      ];

  return (
    <main id="content">
      <section id="top" className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6">
        <h1 className="max-w-[18ch] text-[clamp(2.4rem,5.2vw,4.25rem)] font-medium leading-[1.08] tracking-tight text-fg">
          <Lines lines={headline} />
        </h1>
        {sub.split("\n\n").map((paragraph) => (
          <p key={paragraph} className="mt-5 max-w-2xl text-lg text-muted">
            <LocaleText locale={locale} text={paragraph} />
          </p>
        ))}
        <div className="mt-6 flex h-1 w-full max-w-xs" aria-hidden="true">
          {stageColors.map((color) => (
            <span key={color} className="h-full flex-1" style={{ background: color }} />
          ))}
        </div>
        <Trace locale={locale} />
      </section>

      <section id="story" className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[minmax(220px,420px)_minmax(0,1fr)] lg:py-24">
        <div className="relative h-[28rem] overflow-hidden">
          <Portrait tone="outdoor" alt={copy.outdoorAlt} sizes="(min-width: 1024px) 420px, 92vw" className="object-cover object-[center_30%]" />
        </div>
        <div>
          <h2 className="text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.aboutTitle}</h2>
          {copy.about.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-xl text-lg text-muted">
              <LocaleText locale={locale} text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      <section id="catalog" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-8 sm:px-6">
        <h2 className="mb-8 text-3xl font-medium tracking-tight text-fg sm:text-4xl">{copy.catalogHeading}</h2>
        <CatalogRows locale={locale} />
      </section>

      <section id="method" className="mx-auto max-w-6xl scroll-mt-24 px-4 py-16 sm:px-6">
        <h2 className="max-w-xl text-3xl font-medium tracking-tight text-fg sm:text-4xl">{methodTitle}</h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {method.map((paragraph) => (
            <p key={paragraph} className="text-lg text-muted">
              <LocaleText locale={locale} text={paragraph} />
            </p>
          ))}
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl justify-start px-4 sm:px-6">
        <EmailButton locale={locale} variant="primary" />
      </div>
      <Booking locale={locale} />
    </main>
  );
}
