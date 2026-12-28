import { privacyMetadata } from "../metadata";
import styles from "../privacy.module.css";

export const metadata = privacyMetadata(
  "en",
  "Koban privacy policy",
  "Privacy policy of Koban, the expense tracker app for Android.",
);

export default function KobanPrivacyPage() {
  return (
    <main className={styles.policy}>
      <h1>Koban privacy policy</h1>
      <p className={styles.updated}>Last updated: 22 December 2026</p>
      <p className={styles.lead}>
        Koban is an expense tracker app for Android. It works without sign-up
        and without servers: your data is stored on your phone and nobody else,
        me included, can access it.
      </p>
      <h2>Who is responsible</h2>
      <p>
        Koban is developed and published by Gustavo Sandín Carral, as an
        individual. For any question about this policy or about your data, write
        to me at <a href="mailto:tsugoba@gmail.com">tsugoba@gmail.com</a>.
      </p>
      <h2>What you store on your phone</h2>
      <p>
        The accounts, transactions, categories, budgets, savings goals, notes
        and receipt photos you add to Koban are stored only on your phone, in an
        encrypted database. The encryption key and your PIN are kept in
        Android&apos;s secure storage. Koban does not send this data to any
        server of its own: it has none.
      </p>
      <h2>Backup to Google Drive (optional)</h2>
      <p>
        If you connect your Google account in Settings, Koban can save a copy of
        your data to <strong>your own Google Drive</strong> when you ask it to,
        and restore it later. Koban only asks for access to the files it creates
        in your Drive; it cannot see anything else. The copy includes your
        accounts, transactions, categories and budgets, but not the receipt
        photos. The file stays in your Google account, under your control and
        subject to{" "}
        <a href="https://policies.google.com/privacy">
          Google&apos;s privacy policy
        </a>
        ; I have no access to it. You can disconnect your account at any time.
      </p>
      <h2>Purchases (Koban Pro)</h2>
      <p>
        Koban Pro is bought through Google Play. Google handles the payment:
        Koban never sees your card or your payment details. The app only asks
        Google Play whether your account has bought Koban Pro and stores the
        answer on your phone. As the seller, Google gives me the details of each
        order that I need to handle sales, taxes and refunds.
      </p>
      <h2>Permissions and phone features</h2>
      <ul>
        <li>
          <strong>Fingerprint or biometric unlock:</strong> Android checks it.
          Koban only learns whether it succeeded, never your fingerprint.
        </li>
        <li>
          <strong>Camera and photos:</strong> only when you attach a photo of a
          receipt. The photo stays on your phone.
        </li>
        <li>
          <strong>Notifications:</strong> reminders and budget alerts created by
          the phone itself, without going through any server.
        </li>
        <li>
          <strong>Internet:</strong> only for the Google Drive backup and for
          Google Play purchases.
        </li>
      </ul>
      <h2>What Koban does not do</h2>
      <ul>
        <li>It does not ask you to create an account.</li>
        <li>It does not show ads.</li>
        <li>It does not use analytics, tracking or crash reporting tools.</li>
        <li>It does not sell or share your data with anyone.</li>
      </ul>
      <h2>Importing and exporting</h2>
      <p>
        The CSV files you import are read on your phone. When you export or
        share data (CSV, PDF, image or backup), you choose where it is saved or
        who it is shared with.
      </p>
      <h2>How to delete your data</h2>
      <ul>
        <li>
          In Koban, go to <strong>Settings → Reset data</strong>. Your data is
          also deleted when you uninstall the app.
        </li>
        <li>
          If you made backups to Google Drive, delete them from your Drive.
        </li>
      </ul>
      <h2>Your rights</h2>
      <p>
        As I do not store your data, you can view, correct, export and delete it
        yourself from the app. If you have any questions or want to exercise
        your data protection rights, write to me at{" "}
        <a href="mailto:tsugoba@gmail.com">tsugoba@gmail.com</a>. You can also
        lodge a complaint with the{" "}
        <a href="https://www.aepd.es">Spanish Data Protection Agency (AEPD)</a>.
      </p>
      <h2>Children</h2>
      <p>
        Koban is meant for adults and does not collect data from anyone,
        children included.
      </p>
      <h2>Changes to this policy</h2>
      <p>
        If Koban changes what it does with your data, I will update this page
        and the date above.
      </p>
    </main>
  );
}
