import { hasHebrew } from "@/lib/bidi";
import { LocaleText } from "@/components/MixedText";
import { getDict } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { posts } from "@/lib/posts";

export default function Blog({ locale }: { locale: Locale }) {
  const copy = getDict(locale).blog;

  return (
    <section id="blog" className="scroll-mt-24 px-4 py-16 sm:px-6 md:py-24">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className={`font-mono text-label text-agent ${locale === "en" ? "uppercase tracking-widest" : ""}`}>
              {copy.eyebrow}
            </p>
            <h2 className="font-display text-h2 mt-3 text-fg">{copy.title}</h2>
            <p className="mt-4 text-lg text-muted">{copy.lede}</p>
          </div>
          <a
            href="https://www.linkedin.com/in/eladz/recent-activity/posts/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center font-semibold text-human"
          >
            {copy.all}
          </a>
        </div>
        <ul className="mt-10 border-y border-line">
          {posts.map((post) => (
            <li key={post.href} className="border-b border-line last:border-b-0">
              <a
                href={post.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 flex-col gap-2 py-5 md:flex-row md:items-baseline md:gap-6"
              >
                <span className="shrink-0 font-mono text-label text-agent" dir="ltr" lang="en">
                  {copy.tags[post.tag]}
                </span>
                <span
                  dir={hasHebrew(post.title) ? "rtl" : "ltr"}
                  lang={hasHebrew(post.title) ? "he" : "en"}
                  className="font-display text-h3 text-fg"
                >
                  {hasHebrew(post.title) ? <LocaleText locale="he" text={post.title} /> : post.title}
                </span>
                <span className="shrink-0 text-sm text-muted" dir="ltr">
                  {post.date} · {post.readTime.replace("min", copy.minute)}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
