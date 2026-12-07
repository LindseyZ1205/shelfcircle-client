"use client";
import { BookCard,CollectionCard,Empty,ReviewCard } from "./UI";
import type {PublicProfile} from "@/lib/types";
export default function ProfileContent({data}:{data:PublicProfile}){const {user}=data;return <>
 <header className="profile-header"><div className="profile-avatar" aria-hidden="true">{user.displayName.charAt(0)}</div><div><span className="role-badge">{user.role}</span><h1 style={{marginTop:12}}>{user.displayName}</h1><p className="muted">@{user.username}</p></div></header>
 {user.bio&&<p className="description" style={{maxWidth:760}}>{user.bio}</p>}
 {(user.role==="READER"?user.readingGoal!==undefined:Boolean(user.role==="CURATOR"?user.specialty:user.moderationFocus))&&<p className="panel"><strong>{user.role==="READER"?"Annual reading goal":user.role==="CURATOR"?"Curator specialty":"Moderation focus"}: </strong>{user.role==="READER"?`${user.readingGoal} books`:user.role==="CURATOR"?user.specialty:user.moderationFocus}</p>}
 <section className="section"><span className="eyebrow">THEIR POINT OF VIEW</span><h2>Reviews</h2>{data.reviews.length?<div className="grid">{data.reviews.map(review=><ReviewCard review={review} key={review._id}/>)}</div>:<Empty title="No reviews just yet."/>}</section>
 {user.role==="CURATOR"&&<section className="section"><h2>Collections</h2>{data.collections.length?<div className="grid">{data.collections.map(collection=><CollectionCard collection={collection} key={collection._id}/>)}</div>:<Empty title="Collections are still taking shape."/>}</section>}
 <section className="section"><h2>On their shelf</h2>{data.bookmarks.length?<div className="book-grid">{data.bookmarks.map(item=><BookCard book={item.book} key={item._id}/>)}</div>:<Empty title="An open shelf, ready for a good book."/>}</section>
 </>;}
