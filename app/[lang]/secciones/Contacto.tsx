import type { Contenido } from "@/content";

export function Contacto({ c }: { c: Contenido["contacto"] }) {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo">
      <h2 id="contacto-titulo">{c.titulo}</h2>
      <p>{c.subtitulo}</p>
      <ul>
        <li>
          <a href={`mailto:${c.email}`}>{c.email}</a>
        </li>
        {c.enlaces.map((e) => (
          <li key={e.href}>
            <a href={e.href}>{e.etiqueta}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
