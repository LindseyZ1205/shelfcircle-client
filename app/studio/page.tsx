"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth";
import { useAction, useResource } from "@/lib/hooks";
import { send } from "@/lib/api";
import type { Collection } from "@/lib/types";
import { CollectionCard, Empty, RequireAuth, State } from "@/components/UI";
export default function StudioPage(){return <RequireAuth roles={["CURATOR"]}><Studio/></RequireAuth>;}
function Studio(){
 const user=useAuth(s=>s.user),router=useRouter(),action=useAction();
 const collections=useResource<Collection[]>("/api/collections",user?._id||"");
 const [title,setTitle]=useState(""),[description,setDescription]=useState("");
 const own=collections.data?.filter(item=>item.owner._id===user?._id)??[];
 return <section className="page-section"><div className="page-intro"><span className="eyebrow">THE CURATOR’S STUDIO</span><h1>Bring a few good books together.</h1><p>A theme, a feeling, a question. Give your collection a beginning, then discover books to make it your own.</p></div>
 <form className="panel" onSubmit={e=>{e.preventDefault();if(!title.trim()){action.setError("Please give your collection a title.");return;}void action.run(async()=>{const item=await send<Collection>("/api/collections","POST",{title:title.trim(),description:description.trim()});router.push(`/collections/${item._id}`);});}}><h2>Start a collection</h2><label className="field">Collection title<input required maxLength={150} placeholder="For example: Stories for a rainy afternoon" value={title} onChange={e=>setTitle(e.target.value)}/></label><label className="field">Description<textarea maxLength={3000} placeholder="What connects the books on this shelf?" value={description} onChange={e=>setDescription(e.target.value)}/></label><p className="field-note">Collections are public. After creating one, open a book from Discover and choose Add book.</p>{action.error&&<p className="alert error" role="alert">{action.error}</p>}<button className="button" disabled={action.busy}>{action.busy?"Creating...":"Create collection"}</button></form>
 <section className="section"><div className="section-heading"><h2>Your collections</h2><Link href="/search">Find a book ↗</Link></div><State loading={collections.loading} error={collections.error} retry={collections.refresh}/>{collections.data&&(own.length?<div className="grid">{own.map(item=><CollectionCard key={item._id} collection={item}/>)}</div>:<Empty title="Your first collection starts above."/>)}</section></section>;
}
