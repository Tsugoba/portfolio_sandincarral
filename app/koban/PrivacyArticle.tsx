import type { ReactNode } from "react";

// Texto legal largo: los estilos van aquí, una vez, y no en cada párrafo.
export function PrivacyArticle({
  title,
  updated,
  lead,
  children,
}: {
  title: string;
  updated: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <main className="mx-auto max-w-[44rem] px-gutter pt-[clamp(32px,6vw,64px)] pb-20 wrap-break-word">
      <h1 className="mb-2 text-[clamp(1.75rem,5vw,2.375rem)] leading-[1.2] font-bold tracking-[-0.01em]">
        {title}
      </h1>
      <p className="mb-7 text-md text-muted-foreground">{updated}</p>
      <p className="mb-4 text-[1.1875rem]">{lead}</p>
      <div className="[&_a]:text-primary [&_a]:underline [&_h2]:mt-10 [&_h2]:mb-2 [&_h2]:text-[1.25rem] [&_h2]:leading-[1.35] [&_h2]:font-bold [&_li]:mb-2 [&_li]:marker:text-primary [&_p]:mb-4 [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-[1.25em]">
        {children}
      </div>
    </main>
  );
}
