# ShelfCircle

A reading community for discovering books, saving a shelf, sharing reviews, and publishing themed collections.

**Yingzi Zhang — CS5610 Section 09 (CRN 21441). Individual Open-Ended Web Application final project.**

## Live application

- [ShelfCircle website](https://yingzi-shelfcircle.vercel.app)
- [Project member, sources, and user guide](https://yingzi-shelfcircle.vercel.app/about)
- [Deployed Express API](https://yingzi-shelfcircle-api.onrender.com)
- [Design wiki and UML](https://github.com/LindseyZ1205/shelfcircle-client/wiki/Design)

The API uses a free Render service, which may take about a minute to wake after inactivity. An initial slow request is different from a failed account or empty catalog; retry after the service wakes.

## Goals and user guide

Visitors can search Open Library and explore book details, reviews, public profiles, and collections without an account. Creating an account enables personal contributions.

- **Reader:** save books, write and edit personal reviews, update a reading goal.
- **Curator:** publish and edit themed collections, add or remove books, update a reading specialty.
- **Moderator:** review community contributions in a separate workspace, remove content with a recorded reason, update the moderation focus.

Start at `/`, then `/search`. A search uses `/search?criteria=...`, so reloading preserves the query. Open `/details/{workId}` to see remote book information alongside local community activity. `/profile` is the authenticated user's page; `/profile/{userId}` is a public profile. `/studio` and `/moderation` are restricted role workspaces. Public registration offers Reader and Curator; Moderator is a seeded demonstration role.

The public `/about` page includes member information and links to both repositories. `/privacy` explains public data, private account information, external providers, and retention. A first-visit notice links to it.

## Demonstration accounts

| Username | Role | Password |
| --- | --- | --- |
| `reader_demo` | Reader | `ShelfDemo123!` |
| `curator_demo` | Curator | `ShelfDemo123!` |
| `moderator_demo` | Moderator | `ShelfDemo123!` |

These are fictional shared classroom accounts. Use a newly registered account to demonstrate separate user activity. Do not enter sensitive information or reuse a real password.

## Architecture and design decisions

Next.js and React provide the client, Tailwind provides the CSS foundation, and Zustand manages shared client state. An Express API validates input and permissions, uses Mongoose models, and stores application records and sessions in MongoDB. Client service modules centralize requests.

Open Library supplies real search results and work details. The server proxy adds caching, throttling, and safe identifier validation; it does not replace external search with a local catalog search. Local Book snapshots support relationships with reviews, bookmarks, and collection items. External failures must be shown as failures, not replaced with invented results.

Three Mongoose discriminators extend the common User model: ReaderProfile (`readingGoal`), CuratorProfile (`specialty`), and ModeratorProfile (`moderationFocus`). Role differences are enforced by the API as well as the interface. Public profile responses omit private email, phone, and password hashes. Usernames cannot be changed.

The main domain models are Book, Review, and Collection. Bookmark implements User ↔ Book; CollectionItem implements Collection ↔ Book. User → Review and Book → Review provide two one-to-many relationships. Compound unique indexes prevent duplicate bookmarks, collection memberships, and duplicate reviews by one user on one book.

See the [Design wiki](https://github.com/LindseyZ1205/shelfcircle-client/wiki/Design) and the tracked [design source](docs/Design.md) for the UML diagram.

## Run locally

Start the [Express server](https://github.com/LindseyZ1205/shelfcircle-server) with its private environment configuration. In this client, copy `.env.example` to `.env.local`, set the API origin, then:

```sh
npm ci
npm run dev -- --port 3014
```

Use `http://localhost:3014`. Keep `localhost` consistent with the server's allowed origin. Configure the actual public API origin before building for Vercel; Next.js embeds public environment values at build time. Database credentials and session secrets belong only in private server configuration.

```sh
npm run lint
npm run build
```

The backend repository documents its type checks, API tests, and environment variables. A successful build is not evidence of a hosted submission or an official course grade.

Verification on December 6, 2026 covered production build/lint, Mongo integration tests, 25 deployed API smoke checks, live browser login and collection editing, real Open Library search/details, Reader registration/profile/review updates, reload persistence, and a 390-pixel mobile layout with no horizontal overflow. The official grade is assigned by the course staff during the project demonstration.

## Sources and assistance

- [Open-Ended requirements](https://kambaz.dev/2026/fall/webdev/project/open-ended)
- [Official rubric](https://kambaz.dev/2026/fall/webdev/project/open-ended/checklist)
- [Open Library Search API](https://openlibrary.org/dev/docs/api/search)
- [Open Library Works API](https://openlibrary.org/dev/docs/api/books)
- [Frontend repository](https://github.com/LindseyZ1205/shelfcircle-client)
- [Server repository](https://github.com/LindseyZ1205/shelfcircle-server)

Book metadata and covers come from Open Library. Seeded community content is fictional demonstration data. Codex generated implementation code, documentation, and verification at the student's request. This records AI assistance; it does not claim independent student authorship or establish permission under the course's AI policy.
