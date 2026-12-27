import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Gustavo Sandin Carral · Desarrollador Frontend",
  description:
    "Portfolio de Gustavo Sandin Carral, desarrollador frontend con React y Next.js.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
