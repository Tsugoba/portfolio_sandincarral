import type { Contenido } from "@/content";

const REPO = "https://github.com/Tsugoba/portfolio_sandincarral#readme";

export function ComoTrabajo({ c }: { c: Contenido["comoTrabajo"] }) {
  return (
    <section id="como-trabajo" aria-labelledby="como-trabajo-titulo">
      <h2 id="como-trabajo-titulo">{c.titulo}</h2>
      <figure>
        <figcaption>{c.archivo}</figcaption>
        <ol>
          {c.pasos.map((paso) => (
            <li key={paso}>{paso}</li>
          ))}
        </ol>
      </figure>
      <p>
        <a href={REPO}>{c.enlaceIA}</a>
      </p>
    </section>
  );
}
