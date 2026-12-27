import { notFound } from "next/navigation";
import { getContenido } from "@/content";
import { isLocale } from "@/i18n/config";
import { ComoTrabajo } from "./secciones/ComoTrabajo";
import { Contacto } from "./secciones/Contacto";
import { Experiencia } from "./secciones/Experiencia";
import { Formacion } from "./secciones/Formacion";
import { Hero } from "./secciones/Hero";
import { ProyectoDestacado } from "./secciones/ProyectoDestacado";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const c = getContenido(lang);
  return (
    <main>
      <Hero c={c.hero} />
      <ProyectoDestacado c={c.proyecto} lang={lang} />
      <Experiencia c={c.experiencia} />
      <ComoTrabajo c={c.comoTrabajo} />
      <Formacion c={c.formacion} />
      <Contacto c={c.contacto} />
    </main>
  );
}
