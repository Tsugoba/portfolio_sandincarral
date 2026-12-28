import { notFound } from "next/navigation";
import { getContent } from "@/content";
import { isLocale } from "@/i18n/config";
import { BuiltWithAi } from "./sections/BuiltWithAi";
import { Contact } from "./sections/Contact";
import { Education } from "./sections/Education";
import { Experience } from "./sections/Experience";
import { FeaturedProject } from "./sections/FeaturedProject";
import { Hero } from "./sections/Hero";
import { HowIWork } from "./sections/HowIWork";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);
  return (
    <main className="mx-auto max-w-page px-gutter">
      <Hero content={content.hero} />
      <FeaturedProject content={content.project} />
      <Experience content={content.experience} />
      <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-8 max-lg:grid-cols-1 max-lg:gap-0">
        <HowIWork content={content.howIWork} />
        {/* La tarjeta de IA va pegada a Formación, sin el espacio de la sección. */}
        <div className="pb-14 [&>section:first-child]:pb-0">
          <Education content={content.education} />
          <BuiltWithAi content={content.builtWithAi} />
        </div>
      </div>
      <Contact content={content.contact} />
    </main>
  );
}
