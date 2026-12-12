export type VideoSources = {
  webm: string;
  mp4: string;
  poster: string;
};

export const TECHNICAL_VIDEO: VideoSources = {
  webm: "/video/hero-sdlc.webm",
  mp4: "/video/hero-sdlc.mp4",
  poster: "/video/hero-sdlc-poster.webp",
};

/**
 * Talking-to-camera film for the hero.
 * Leave null until those files are in public/. While this is null the hero
 * renders no video, and the lines below stay off the page.
 */
export const HERO_TALKING_VIDEO: VideoSources | null = null;

export const HERO_TALKING_CAPTIONS = {
  he: {
    lines: [
      "AI לא רק מאיץ את העבודה. הוא משנה אותה.",
      "אני אלעד זוארץ. בארגון פיתוח של כ-300 מפתחים בניתי תהליך שבו Agents מבצעים את העבודה, ואנשים מגדירים, מאשרים ומחליטים.",
      "גיליתי שהאתגר האמיתי מתחיל אחרי שהטכנולוגיה עובדת. כשמכונה מתחילה לבצע עבודה, משתנים התפקידים, מבנה הצוותים והדרך שבה נוצר ערך.",
      "רוב הארגונים כבר משתמשים ב-AI. אבל יותר פעילות אינה בהכרח יותר ערך. השאלה היא איך הופכים יכולת טכנולוגית לשינוי בדרך שבה הארגון עובד.",
      "את זה אני מביא לארגונים: הרצאות שמשנות את נקודת המבט, סדנאות שמחברות עקרונות לעבודה היומיומית, ייעוץ להנהלות ותוכניות הטמעה.",
      "היכולות של AI משתנות במהירות. השאלה היא אם הארגון שלכם משתנה באותו הקצב. בואו נדבר.",
    ],
    end: "אלעד זוארץ | הרצאות, סדנאות, ייעוץ, תוכניות הטמעה",
  },
  en: {
    lines: [
      "AI doesn't just speed up work. It changes it.",
      "I'm Elad Zoarets. In an R&D organization of about 300 developers, I built a process where Agents do the work, and people define, approve and decide.",
      "I found that the real challenge starts once the technology works. When machines start doing work, roles, team structures and the way value is created all change.",
      "Most organizations already use AI. But more activity isn't necessarily more value. The question is how to turn technological capability into a change in how the organization works.",
      "That's what I bring to organizations: talks that shift perspective, workshops that connect principles to daily work, leadership advisory and adoption programs.",
      "AI capabilities are changing fast. The question is whether your organization is changing at the same pace. Let's talk.",
    ],
    end: "Elad Zoarets | Talks, workshops, advisory, adoption programs",
  },
} as const;

export function heroVideoSources(): VideoSources {
  return HERO_TALKING_VIDEO ?? TECHNICAL_VIDEO;
}
