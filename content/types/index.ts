import type { BuiltWithAiContent } from "./builtWithAi";
import type { ContactContent } from "./contact";
import type { EducationContent } from "./education";
import type { ExperienceContent } from "./experience";
import type { HeroContent } from "./hero";
import type { HowIWorkContent } from "./howIWork";
import type { MetaContent } from "./meta";
import type { NavContent } from "./nav";
import type { NotFoundContent } from "./notFound";
import type { ProjectContent } from "./project";

export type Content = {
  meta: MetaContent;
  nav: NavContent;
  hero: HeroContent;
  project: ProjectContent;
  experience: ExperienceContent;
  howIWork: HowIWorkContent;
  builtWithAi: BuiltWithAiContent;
  education: EducationContent;
  contact: ContactContent;
  notFound: NotFoundContent;
};

export type * from "./builtWithAi";
export type * from "./contact";
export type * from "./education";
export type * from "./experience";
export type * from "./hero";
export type * from "./howIWork";
export type * from "./meta";
export type * from "./nav";
export type * from "./notFound";
export type * from "./project";
