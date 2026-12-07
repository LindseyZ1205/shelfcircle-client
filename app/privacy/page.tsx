import Link from "next/link";
import styles from "../about/about.module.css";

export default function PrivacyPage() {
  return (
    <main className={styles.document}>
      <Link href="/">← Back to ShelfCircle</Link>
      <p className={styles.eyebrow}>Privacy notice</p>
      <h1>Know what you share.</h1>
      <p>Effective December 6, 2026. ShelfCircle is a CS5610 classroom demonstration by Yingzi Zhang.</p>
      <section><h2>Public community content</h2><p>Your username, display name, biography, role details, saved books, reviews, and collections appear on public pages. Anyone can browse them without signing in. Use fictional information when trying the demonstration.</p></section>
      <section><h2>Private account information</h2><p>Email and phone are shown only to the account owner through the app. Passwords are stored as salted hashes, not readable text. A session cookie keeps you signed in. Browser storage remembers whether you have dismissed the first-visit privacy notice.</p></section>
      <section><h2>External services</h2><p>Search terms and book identifiers are sent to Open Library to retrieve catalog information. Loading cover images contacts Open Library&apos;s cover service. Vercel hosts the client, Render hosts the API, and MongoDB Atlas stores application data. These providers may process connection information such as IP addresses as part of their services.</p></section>
      <section><h2>Your choices</h2><p>You can browse without an account, edit your profile, remove a bookmark, and edit or delete your own reviews. Curators can manage their own collections. Moderators can remove community content. Shared demonstration accounts are visible and editable by other visitors.</p><p>Classroom records are retained for project evaluation; this prototype does not promise automatic data deletion. Do not enter sensitive information or passwords used elsewhere.</p></section>
      <p><Link href="/about">Project information and source repositories</Link></p>
    </main>
  );
}
