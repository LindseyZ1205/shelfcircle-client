import Link from "next/link";
import styles from "./about.module.css";

export default function AboutPage() {
  return (
    <main className={styles.document}>
      <Link href="/">← Back to ShelfCircle</Link>
      <p className={styles.eyebrow}>About this project</p>
      <h1>A small place for your next good read.</h1>
      <p>ShelfCircle brings book discovery, personal shelves, reviews, and shared reading lists into one community.</p>
      <section>
        <h2>Project member</h2>
        <p>Yingzi Zhang — CS5610, Section 09 (CRN 21441). Individual final project.</p>
        <p><a href="https://github.com/LindseyZ1205/shelfcircle-client">Frontend repository</a> · <a href="https://github.com/LindseyZ1205/shelfcircle-server">Server repository</a> · <a href="https://github.com/LindseyZ1205/shelfcircle-client/wiki/Design">Design and data model</a> · <a href="https://yingzi-shelfcircle-api.onrender.com">Live API</a></p>
      </section>
      <section>
        <h2>Start with a book</h2>
        <ol>
          <li>Use <Link href="/search">Search</Link> to find a title or author. Search results and book details come from Open Library.</li>
          <li>Open a book to see its description and community reviews. You can browse without an account.</li>
          <li><Link href="/register">Create an account</Link> to save books and write a review. Your profile brings your contributions together.</li>
          <li>Choose Curator at registration to build and share reading collections. Add books from their detail pages.</li>
        </ol>
      </section>
      <section>
        <h2>Three ways to take part</h2>
        <dl>
          <dt>Reader</dt><dd>Keep a personal shelf, share reviews, and set a reading goal.</dd>
          <dt>Curator</dt><dd>Create and edit themed collections, add books, and share a reading specialty.</dd>
          <dt>Moderator</dt><dd>Use the moderation workspace to review community contributions and remove inappropriate content.</dd>
        </dl>
        <p>Moderator access is provided through a demonstration account, not public registration.</p>
      </section>
      <section>
        <h2>Classroom demonstration</h2>
        <p>Use <code>reader_demo</code>, <code>curator_demo</code>, or <code>moderator_demo</code> with password <code>ShelfDemo123!</code> on the <Link href="/login">login page</Link>. These are shared fictional accounts. Other visitors can change their data; use a new account to test separate personal activity.</p>
        <p>This is a classroom prototype. Please do not enter sensitive information or reuse a password from another service.</p>
        <p>The free API service may need about a minute to wake after inactivity. If an initial request fails, wait briefly and retry.</p>
      </section>
      <section>
        <h2>How it is built</h2>
        <p>Next.js and React provide the pages, Zustand keeps shared client state, and Tailwind supports the interface. An Express API validates requests and uses Mongoose to save accounts, reviews, bookmarks, and collections in MongoDB. Sessions identify the current user, while server permissions enforce ownership and role boundaries.</p>
        <p>Open Library supplies the book catalog. Local records connect that catalog to community activity. Search terms stay in the URL so a search can be shared and reopened.</p>
        <p>Public profiles show community contributions. Email and phone are private to the account owner. See the <Link href="/privacy">privacy notice</Link> for details.</p>
      </section>
      <section>
        <h2>Sources and assistance</h2>
        <p>Book metadata and cover images are provided by <a href="https://openlibrary.org">Open Library</a>. Content labeled as demonstration activity uses fictional accounts.</p>
        <p>Codex generated and checked implementation code and documentation at the student&apos;s request. This disclosure does not claim independent student authorship or establish permission under the course&apos;s AI policy.</p>
      </section>
    </main>
  );
}
