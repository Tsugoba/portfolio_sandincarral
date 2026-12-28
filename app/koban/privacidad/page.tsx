import { privacyMetadata } from "../metadata";
import styles from "../privacy.module.css";

export const metadata = privacyMetadata(
  "es",
  "Política de privacidad de Koban",
  "Política de privacidad de Koban, la app de control de gastos para Android.",
);

export default function KobanPrivacyPage() {
  return (
    <main className={styles.policy}>
      <h1>Política de privacidad de Koban</h1>
      <p className={styles.updated}>
        Última actualización: 22 de diciembre de 2026
      </p>
      <p className={styles.lead}>
        Koban es una app de control de gastos para Android. Funciona sin
        registro y sin servidores: tus datos se guardan en tu móvil y nadie más,
        tampoco yo, tiene acceso a ellos.
      </p>
      <h2>Responsable</h2>
      <p>
        Koban la desarrolla y publica Gustavo Sandín Carral, como particular.
        Para cualquier pregunta sobre esta política o sobre tus datos, escríbeme
        a <a href="mailto:tsugoba@gmail.com">tsugoba@gmail.com</a>.
      </p>
      <h2>Lo que guardas en tu móvil</h2>
      <p>
        Las cuentas, movimientos, categorías, presupuestos, objetivos de ahorro,
        notas y fotos de tickets que añades a Koban se guardan solo en tu móvil,
        en una base de datos cifrada. La clave de cifrado y tu PIN se guardan en
        el almacén seguro de Android. Koban no envía estos datos a ningún
        servidor propio: no tiene ninguno.
      </p>
      <h2>Copia de seguridad en Google Drive (opcional)</h2>
      <p>
        Si conectas tu cuenta de Google en Ajustes, Koban puede guardar una
        copia de tus datos en <strong>tu propio Google Drive</strong> cuando tú
        lo pides, y restaurarla después. Koban solo pide permiso para los
        archivos que ella misma crea en tu Drive, no puede ver el resto. La
        copia incluye tus cuentas, movimientos, categorías y presupuestos, pero
        no las fotos de los tickets. El archivo queda en tu cuenta de Google,
        bajo tu control y sujeto a la{" "}
        <a href="https://policies.google.com/privacy">
          política de privacidad de Google
        </a>
        ; yo no tengo acceso a él. Puedes desconectar tu cuenta en cualquier
        momento.
      </p>
      <h2>Compras (Koban Pro)</h2>
      <p>
        Koban Pro se compra con Google Play. El pago lo gestiona Google: Koban
        nunca ve tu tarjeta ni tus datos de pago. La app solo pregunta a Google
        Play si tu cuenta ha comprado Koban Pro y guarda la respuesta en tu
        móvil. Como vendedor, Google me facilita los datos de cada pedido que
        necesito para la gestión de ventas, impuestos y reembolsos.
      </p>
      <h2>Permisos y funciones del móvil</h2>
      <ul>
        <li>
          <strong>Huella o desbloqueo biométrico:</strong> lo comprueba Android.
          Koban solo recibe si ha sido correcto, nunca tu huella.
        </li>
        <li>
          <strong>Cámara y fotos:</strong> solo cuando adjuntas la foto de un
          ticket. La foto se queda en tu móvil.
        </li>
        <li>
          <strong>Notificaciones:</strong> recordatorios y avisos de presupuesto
          que crea el propio móvil, sin pasar por ningún servidor.
        </li>
        <li>
          <strong>Internet:</strong> solo para la copia en Google Drive y para
          las compras de Google Play.
        </li>
      </ul>
      <h2>Lo que Koban no hace</h2>
      <ul>
        <li>No te pide crear una cuenta.</li>
        <li>No muestra anuncios.</li>
        <li>
          No usa herramientas de analítica, seguimiento ni informes de errores.
        </li>
        <li>No vende ni comparte tus datos con nadie.</li>
      </ul>
      <h2>Importar y exportar</h2>
      <p>
        Los archivos CSV que importas se leen en tu móvil. Cuando exportas o
        compartes datos (CSV, PDF, imagen o copia de seguridad), eliges tú dónde
        se guardan o con quién se comparten.
      </p>
      <h2>Cómo borrar tus datos</h2>
      <ul>
        <li>
          En Koban, ve a <strong>Ajustes → Borrar todos los datos</strong>.
          También se borran al desinstalar la app.
        </li>
        <li>Si hiciste copias en Google Drive, bórralas desde tu Drive.</li>
      </ul>
      <h2>Tus derechos</h2>
      <p>
        Como no guardo tus datos, puedes consultarlos, corregirlos, exportarlos
        y borrarlos tú mismo desde la app. Si tienes alguna duda o quieres
        ejercer tus derechos de protección de datos, escríbeme a{" "}
        <a href="mailto:tsugoba@gmail.com">tsugoba@gmail.com</a>. También puedes
        presentar una reclamación ante la{" "}
        <a href="https://www.aepd.es">
          Agencia Española de Protección de Datos
        </a>
        .
      </p>
      <h2>Menores</h2>
      <p>
        Koban está pensada para personas mayores de edad y no recoge datos de
        nadie, tampoco de menores.
      </p>
      <h2>Cambios en esta política</h2>
      <p>
        Si Koban cambia lo que hace con tus datos, actualizaré esta página y la
        fecha de arriba.
      </p>
    </main>
  );
}
