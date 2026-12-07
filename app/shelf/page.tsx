"use client";
import Link from "next/link";
import {useAuth} from "@/lib/auth";
import {useAction,useResource} from "@/lib/hooks";
import {send} from "@/lib/api";
import type {Bookmark} from "@/lib/types";
import {BookCard,Empty,RequireAuth,State} from "@/components/UI";
export default function ShelfPage(){return <RequireAuth><Shelf/></RequireAuth>;}
function Shelf(){const user=useAuth(s=>s.user);const shelf=useResource<Bookmark[]>(user?"/api/bookmarks":null,user?._id||"");const action=useAction();return <section className="page-section"><div className="section-heading"><div className="page-intro"><span className="eyebrow">BOOKS YOU WANT TO COME BACK TO</span><h1>Your little library.</h1><p>A home for the books that caught your eye. Your saved books also appear on your public profile.</p></div><Link className="button button-secondary" href="/search">Discover more ↗</Link></div><State loading={shelf.loading} error={shelf.error} retry={shelf.refresh}/>{action.error&&<p className="alert error" role="alert">{action.error}</p>}{shelf.data&&(shelf.data.length?<div className="book-grid">{shelf.data.map(item=><BookCard key={item._id} book={item.book}><button className="text-button" style={{fontSize:11,marginTop:10}} disabled={action.busy} onClick={()=>void action.run(async()=>{await send(`/api/bookmarks/${item.workId}`,"DELETE");shelf.refresh();})}>Remove from shelf</button></BookCard>)}</div>:<Empty title="Make room for your next favorite."><p>Save a book from its details page to add it here.</p><Link href="/search" className="button button-small">Explore books</Link></Empty>)}</section>;}
