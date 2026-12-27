import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Página no encontrada · Page not found",
  robots: { index: false },
};

// Página 404 única para toda la web. Se sirve como HTML estático (no depende
// de JavaScript) y es bilingüe porque no conoce el idioma de la ruta pedida.
export default function GlobalNotFound() {
  return (
    <html lang="es">
      <body>
        <main>
          <h1>Página no encontrada</h1>
          <p>
            <Link href="/es">Volver al inicio</Link>
          </p>
          <p lang="en">Page not found</p>
          <p lang="en">
            <Link href="/en">Back to home</Link>
          </p>
        </main>
      </body>
    </html>
  );
}
