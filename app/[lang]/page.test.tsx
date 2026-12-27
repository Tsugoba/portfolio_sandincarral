import { render, screen, within } from "@testing-library/react";
import { getContenido } from "@/content";
import { ComoTrabajo } from "./secciones/ComoTrabajo";
import { Contacto } from "./secciones/Contacto";
import { Experiencia } from "./secciones/Experiencia";
import { Formacion } from "./secciones/Formacion";
import { Hero } from "./secciones/Hero";
import { ProyectoDestacado } from "./secciones/ProyectoDestacado";

describe.each(["es", "en"] as const)("portada en %s", (lang) => {
  const c = getContenido(lang);

  test("el h1 es el nombre", () => {
    render(<Hero c={c.hero} />);
    expect(
      screen.getByRole("heading", { level: 1, name: "Gustavo Sandin Carral" }),
    ).toBeInTheDocument();
    expect(screen.getByText(c.hero.titular)).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: c.hero.fotoAlt }),
    ).toBeInTheDocument();
  });

  test("proyecto destacado con captura y hoja de ruta", () => {
    render(<ProyectoDestacado c={c.proyecto} lang={lang} />);
    expect(
      screen.getByRole("heading", { level: 2, name: c.proyecto.titulo }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("img", { name: c.proyecto.capturaAlt }),
    ).toBeInTheDocument();
    const hoja = screen.getByRole("list", {
      name: c.proyecto.hojaDeRuta.titulo,
    });
    expect(within(hoja).getAllByRole("listitem")).toHaveLength(4);
  });

  test("experiencia con 3 puestos y 2 casos", () => {
    render(<Experiencia c={c.experiencia} />);
    expect(
      screen.getByRole("heading", { level: 2, name: c.experiencia.titulo }),
    ).toBeInTheDocument();
    const puestos = screen.getByRole("list", { name: c.experiencia.titulo });
    expect(within(puestos).getAllByRole("listitem")).toHaveLength(3);
    for (const caso of c.experiencia.casos) {
      expect(
        screen.getByRole("heading", { level: 3, name: caso.titulo }),
      ).toBeInTheDocument();
      expect(screen.getByText(caso.resultado)).toBeInTheDocument();
    }
  });

  test("cómo trabajo y formación", () => {
    render(
      <>
        <ComoTrabajo c={c.comoTrabajo} />
        <Formacion c={c.formacion} />
      </>,
    );
    expect(
      screen.getByRole("heading", { level: 2, name: c.comoTrabajo.titulo }),
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { level: 2, name: c.formacion.titulo }),
    ).toBeInTheDocument();
    expect(screen.getByText(c.comoTrabajo.pasos[3])).toBeInTheDocument();
    expect(
      screen.getByText(c.formacion.certificaciones[0].nombre),
    ).toBeInTheDocument();
  });

  test("contacto con email", () => {
    render(<Contacto c={c.contacto} />);
    expect(
      screen.getByRole("link", { name: "gustavo@sandincarral.es" }),
    ).toHaveAttribute("href", "mailto:gustavo@sandincarral.es");
  });
});
