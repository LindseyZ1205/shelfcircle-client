"use client";
import { Suspense, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useResource } from "@/lib/hooks";
import type { Book } from "@/lib/types";
import { BookCard, Empty, State } from "@/components/UI";
function SearchRoute(){const params=useSearchParams();const criteria=params.get("criteria")||"";return <Search key={criteria} criteria={criteria}/>;}
function Search({criteria}:{criteria:string}){
 const router=useRouter();const [draft,setDraft]=useState(criteria);
 const results=useResource<{docs:Book[];numFound:number}>(criteria.trim()?`/api/books/search?q=${encodeURIComponent(criteria.trim())}`:null);
 return <section className="page-section"><div className="page-intro"><span className="eyebrow">FOLLOW YOUR CURIOSITY</span><h1>What will you read next?</h1><p>Search Open Library for a title, an author, or a subject. Your next favorite might be one search away.</p></div>
 <form className="search-form" onSubmit={e=>{e.preventDefault();if(draft.trim())router.push(`/search?criteria=${encodeURIComponent(draft.trim())}`);}}><label className="skip-link" htmlFor="book-search">Search books, authors, or subjects</label><input className="input" id="book-search" type="search" placeholder="Try Jane Austen, space, or The Hobbit" required minLength={2} maxLength={120} value={draft} onChange={e=>setDraft(e.target.value)}/><button type="submit" className="button">Search ↗</button></form>
 <State loading={results.loading} error={results.error} retry={results.refresh}/>
 {!criteria&&<Empty title="Every reading adventure begins with a little curiosity."><p>Search a book title, author, or topic above. Results come live from Open Library.</p></Empty>}
 {results.data&&<><div className="section-heading"><p className="muted">{results.data.numFound.toLocaleString()} matches for “{criteria}” · Showing {results.data.docs.length}</p><a href={`https://openlibrary.org/search?q=${encodeURIComponent(criteria)}`} target="_blank" rel="noreferrer">Source ↗</a></div>{results.data.docs.length?<div className="book-grid">{results.data.docs.map(book=><BookCard key={book.workId} book={book}/>)}</div>:<Empty title="No books found this time."><p>Try a shorter title, a different author, or a broader subject.</p></Empty>}</>}
 </section>;
}
export default function SearchPage(){return <Suspense fallback={<State loading error=""/>}><SearchRoute/></Suspense>;}
