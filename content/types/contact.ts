export type ContactIconName = "email" | "linkedin" | "github" | "cv";

export type ContactContent = {
  title: string;
  subtitle: string;
  email: string;
  links: {
    icon: Exclude<ContactIconName, "email">;
    label: string;
    href: string;
  }[];
};
