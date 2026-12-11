import { notFound } from "next/navigation";
import About from "@/components/About";
import Audience from "@/components/Audience";
import Blog from "@/components/Blog";
import Booking from "@/components/Booking";
import CaseStudy from "@/components/CaseStudy";
import Contact from "@/components/Contact";
import EmailButton from "@/components/ui/EmailButton";
import Hero from "@/components/Hero";
import Offers from "@/components/Offers";
import Problem from "@/components/Problem";
import Proof from "@/components/Proof";
import Speaking from "@/components/Speaking";
import Vision from "@/components/Vision";
import { isLocale } from "@/lib/i18n";

export default function Page({ params }: { params: { locale: string } }) {
  if (!isLocale(params.locale)) notFound();
  const locale = params.locale;

  return (
    <main id="content">
      <Hero locale={locale} />
      <Problem locale={locale} />
      <Vision locale={locale} />
      <Offers locale={locale} />
      <CaseStudy locale={locale} />
      <Speaking locale={locale} />
      <About locale={locale} />
      <Proof locale={locale} />
      <Audience locale={locale} />
      <Blog locale={locale} />
      <div className="px-4 pt-16 text-center sm:px-6">
        <EmailButton locale={locale} variant="link" />
      </div>
      <Booking locale={locale} />
      <Contact locale={locale} />
    </main>
  );
}
