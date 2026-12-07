export type Role = "READER" | "CURATOR" | "MODERATOR";
export type User = { _id: string; username: string; displayName: string; bio: string; role: Role; email?: string; phone?: string; readingGoal?: number; specialty?: string; moderationFocus?: string };
export type Book = { _id?: string; workId: string; title: string; authors?: string[]; coverUrl?: string; firstPublishYear?: number; firstPublishDate?: string; description?: string; subjects?: string[]; sourceUrl?: string };
export type Review = { _id: string; workId: string; rating: number; text: string; author: Pick<User,"_id"|"displayName"|"role">; book?: Book; createdAt: string; updatedAt?: string };
export type Collection = { _id: string; title: string; description: string; owner: Pick<User,"_id"|"displayName"|"role">; books?: Book[]; bookCount?: number; createdAt?: string };
export type Bookmark = { _id: string; workId: string; book: Book; createdAt: string };
export type HomeData = { reviews: Review[]; collections: Collection[]; personal: null | { bookmarks: Bookmark[]; reviews: Review[] } };
export type PublicProfile = { user: User; reviews: Review[]; collections: Collection[]; bookmarks: Bookmark[] };
