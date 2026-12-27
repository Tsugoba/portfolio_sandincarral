import Image from "next/image";
import type { Contenido } from "@/content";

export function Hero({ c }: { c: Contenido["hero"] }) {
  return (
    <section aria-labelledby="hero-nombre">
      <p>{c.saludo}</p>
      <h1 id="hero-nombre">Gustavo Sandin Carral</h1>
      <p>
        <strong>{c.titular}</strong>
      </p>
      <p>{c.rol}</p>
      <p>{c.resumen}</p>
      <p>
        <a href="#proyectos">{c.verProyectos}</a>{" "}
        <a href="#contacto">{c.contactar}</a>
      </p>
      <Image
        src="/foto-gustavo.png"
        alt={c.fotoAlt}
        width={800}
        height={800}
        priority
      />
    </section>
  );
}
