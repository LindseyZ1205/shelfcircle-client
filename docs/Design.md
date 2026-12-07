# Design

ShelfCircle is an individual CS5610 Section 09 final project by Yingzi Zhang. Its goal is to connect public book discovery with persistent community reviews and curated reading collections.

## Data model

```mermaid
classDiagram
  class User {
    string _id
    string username
    string displayName
    string passwordHash
    string email
    string phone
    string bio
  }
  class ReaderProfile {
    number readingGoal
  }
  class CuratorProfile {
    string specialty
  }
  class ModeratorProfile {
    string moderationFocus
  }
  class Book {
    string workId
    string title
    string[] authors
    string description
    string sourceUrl
  }
  class Review {
    string _id
    string user
    string book
    number rating
    string text
  }
  class Collection {
    string _id
    string user
    string title
    string description
  }
  class Bookmark {
    string user
    string book
  }
  class CollectionItem {
    string collection
    string book
  }
  class ModerationAction {
    string moderator
    string targetType
    string targetId
    string reason
  }
  User <|-- ReaderProfile
  User <|-- CuratorProfile
  User <|-- ModeratorProfile
  User "1" --> "0..*" Review : writes
  Book "1" --> "0..*" Review : receives
  CuratorProfile "1" --> "0..*" Collection : curates
  User "1" --> "0..*" Bookmark : saves
  Book "1" --> "0..*" Bookmark : saved in
  Collection "1" --> "0..*" CollectionItem : contains
  Book "1" --> "0..*" CollectionItem : included in
  ModeratorProfile "1" --> "0..*" ModerationAction : records
```

The three profile models are Mongoose discriminators in one users collection. They share authentication and identity fields but have distinct persisted role attributes. They are not three copies of one account.

**One-to-many:** one user writes many reviews; one book receives many reviews. **Many-to-many:** users save many books and books are saved by many users through Bookmark; collections contain many books and books belong to many collections through CollectionItem.

## Request flow

1. A visitor submits a search. The query is kept in the URL.
2. The client calls the Express catalog service. It queries Open Library with a bounded request, and returns remote results.
3. A work identifier opens Details. Remote book information is combined with local reviews and collection links.
4. A logged-in action sends the session cookie. The server verifies the actor, role, and record ownership before changing MongoDB data.
5. Reloading retrieves the stored records. The browser is not the persistence layer.

## Decisions and limits

- Read-only discovery and public profiles are accessible without login. Personal writes require identity.
- Reader, Curator, and Moderator have different workspaces. Public signup cannot create a Moderator.
- Private contact fields are excluded from public responses. A hidden form is not an access-control boundary.
- A normalized local Book record lets many reviews and collections share one external work identifier.
- Unique pair indexes keep bookmarks, collection membership, and a user's review on a book from being duplicated.
- Open Library can be slow or unavailable. Caching and throttling reduce requests; visible errors allow retry without presenting invented remote results.
- The deployment uses classroom accounts and fictional seed activity. Shared demo accounts are unsuitable for private data.
- AI assistance is disclosed in both repositories and the public About page; disclosure does not itself establish course authorization.

## User guide

Browse Home, Search, a book's Details, and another member's Profile without signing in. Register as Reader to save and review books, or Curator to publish collections. Use your Profile to update personal information and follow links to your contributions. Use the seeded Moderator account to inspect and moderate community activity. The privacy notice is linked in the site navigation/footer and on the first visit.
