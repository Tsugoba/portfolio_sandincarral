import type { Contenido } from "@/content";

export function Experiencia({ c }: { c: Contenido["experiencia"] }) {
  return (
    <section id="experiencia" aria-labelledby="experiencia-titulo">
      <h2 id="experiencia-titulo">{c.titulo}</h2>
      <ol aria-label={c.titulo}>
        {c.puestos.map((p) => (
          <li key={p.fechas}>
            <p>{p.fechas}</p>
            <p>
              <strong>
                {p.puesto} · {p.empresa}
              </strong>
            </p>
            <p>{p.descripcion}</p>
          </li>
        ))}
      </ol>
      {c.casos.map((caso) => (
        <article key={caso.titulo}>
          <p>{caso.etiqueta}</p>
          <h3>{caso.titulo}</h3>
          <dl>
            <dt>{c.etiquetas.contexto}</dt>
            <dd>{caso.contexto}</dd>
            <dt>{c.etiquetas.accion}</dt>
            <dd>{caso.accion}</dd>
            <dt>{c.etiquetas.resultado}</dt>
            <dd>{caso.resultado}</dd>
          </dl>
        </article>
      ))}
    </section>
  );
}
