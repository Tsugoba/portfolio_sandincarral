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
import styles from "./page.module.css";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const content = getContent(lang);
  return (
    <main className={styles.main}>
      <Hero content={content.hero} />
      <FeaturedProject content={content.project} locale={lang} />
      <Experience content={content.experience} />
      <div className={styles.split}>
        <HowIWork content={content.howIWork} />
        <div className={styles.aside}>
          <Education content={content.education} />
          <BuiltWithAi content={content.builtWithAi} />
        </div>
      </div>
      <Contact content={content.contact} />
    </main>
  );
}
