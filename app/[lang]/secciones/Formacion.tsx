import type { Contenido } from "@/content";

export function Formacion({ c }: { c: Contenido["formacion"] }) {
  return (
    <section id="formacion" aria-labelledby="formacion-titulo">
      <h2 id="formacion-titulo">{c.titulo}</h2>
      <ul>
        {c.estudios.map((e) => (
          <li key={e.nombre}>
            [{e.periodo}] <span>{e.nombre}</span>
          </li>
        ))}
        {c.certificaciones.map((cert) => (
          <li key={cert.nombre}>
            [{cert.etiqueta}] <span>{cert.nombre}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
