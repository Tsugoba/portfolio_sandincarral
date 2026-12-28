import { SiteDocument } from "../../SiteDocument";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <SiteDocument locale="es">{children}</SiteDocument>;
}
