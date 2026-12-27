import Image from "next/image";
import type { Locale } from "@/i18n/config";
import type { Contenido } from "@/content";

const capturas: Record<Locale, string> = {
  es: "/koban-inicio-es.png",
  en: "/koban-home-en.png",
};

export function ProyectoDestacado({
  c,
  lang,
}: {
  c: Contenido["proyecto"];
  lang: Locale;
}) {
  return (
    <section id="proyectos" aria-labelledby="proyectos-titulo">
      <h2 id="proyectos-titulo">{c.titulo}</h2>
      <Image
        src={capturas[lang]}
        alt={c.capturaAlt}
        width={1080}
        height={1920}
      />
      <h3>{c.nombre}</h3>
      <p>{c.descripcion}</p>
      <dl>
        {c.datos.map((d) => (
          <div key={d.etiqueta}>
            <dt>{d.etiqueta}</dt>
            <dd>{d.valor}</dd>
          </div>
        ))}
      </dl>
      <h3 id="hoja-de-ruta">{c.hojaDeRuta.titulo}</h3>
      <p>{c.hojaDeRuta.fase}</p>
      <ol aria-label={c.hojaDeRuta.titulo}>
        {c.hojaDeRuta.pasos.map((p) => (
          <li key={p.nombre} data-estado={p.estado}>
            {p.nombre} · {p.estadoTexto}
          </li>
        ))}
      </ol>
    </section>
  );
}
