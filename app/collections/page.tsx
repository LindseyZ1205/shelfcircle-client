"use client";
import Link from "next/link";
import { useAuth } from "@/lib/auth";
import { useResource } from "@/lib/hooks";
import type { Collection } from "@/lib/types";
import { CollectionCard, Empty, State } from "@/components/UI";
export default function Collections(){const list=useResource<Collection[]>("/api/collections");const user=useAuth(s=>s.user);return <section className="page-section"><div className="section-heading"><div className="page-intro"><span className="eyebrow">CHOSEN WITH CARE</span><h1>Good books belong together.</h1><p>Reading lists with a point of view, made by our community curators.</p></div>{user?.role==="CURATOR"&&<Link href="/studio" className="button">My curator studio</Link>}</div><State loading={list.loading} error={list.error} retry={list.refresh}/>{list.data&&(list.data.length?<div className="grid">{list.data.map(item=><CollectionCard collection={item} key={item._id}/>)}</div>:<Empty title="A blank shelf is full of possibility."><p>Curators can create the first collection in their studio.</p></Empty>)}</section>;}
