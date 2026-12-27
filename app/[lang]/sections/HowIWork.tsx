import type { HowIWorkContent } from "@/content";

const REPO_README = "https://github.com/Tsugoba/portfolio_sandincarral#readme";

export function HowIWork({ content }: { content: HowIWorkContent }) {
  return (
    <section id="como-trabajo" aria-labelledby="how-i-work-title">
      <h2 id="how-i-work-title">{content.title}</h2>
      <figure>
        <figcaption>{content.fileName}</figcaption>
        <ol>
          {content.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </figure>
      <p>
        <a href={REPO_README}>{content.aiLink}</a>
      </p>
    </section>
  );
}
