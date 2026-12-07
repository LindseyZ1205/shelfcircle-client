"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { send } from "@/lib/api";
import { useAction } from "@/lib/hooks";
import { useAuth } from "@/lib/auth";
import type { User } from "@/lib/types";
export default function AuthForm({register=false}:{register?:boolean}) {
 const router=useRouter(),setUser=useAuth(s=>s.setUser),action=useAction();
 const [form,setForm]=useState({username:"",password:"",displayName:"",email:"",phone:"",role:"READER",readingGoal:"12",specialty:""});
 const change=(key:keyof typeof form,value:string)=>setForm({...form,[key]:value});
 return <section className="auth-card"><span className="eyebrow">YOUR CIRCLE STARTS HERE</span><h1>{register?"Make room for good books.":"Good to see you again."}</h1><p className="muted">{register?"A new shelf. A new conversation. A new chapter.":"Sign in to pick up where you left off."}</p>
 <form onSubmit={e=>{e.preventDefault();void action.run(async()=>{const user=await send<User>(register?"/api/auth/register":"/api/auth/signin","POST",register?{...form,username:form.username.trim(),displayName:form.displayName.trim(),readingGoal:Number(form.readingGoal)}:{username:form.username.trim(),password:form.password});setUser(user);router.push(register?"/profile":"/");});}}>
 {register&&<label className="field">Display name<input required maxLength={80} placeholder="How should readers know you?" value={form.displayName} onChange={e=>change("displayName",e.target.value)} autoComplete="nickname"/></label>}
 <label className="field">Username<input required minLength={3} maxLength={30} pattern="[A-Za-z0-9_]{3,30}" placeholder="Letters, numbers, and underscores" value={form.username} onChange={e=>change("username",e.target.value)} autoComplete="username"/></label>
 <label className="field">Password<input type="password" required minLength={register?8:undefined} placeholder={register?"At least 8 characters":"Your password"} value={form.password} onChange={e=>change("password",e.target.value)} autoComplete={register?"new-password":"current-password"}/></label>
 {register&&<><label className="field">Email <span className="field-note">Optional. Only visible to you.</span><input type="email" placeholder="you@example.com" value={form.email} onChange={e=>change("email",e.target.value)} autoComplete="email"/></label><label className="field">I would like to join as<select value={form.role} onChange={e=>change("role",e.target.value)}><option value="READER">Reader — discover, save, and review books</option><option value="CURATOR">Curator — also create public reading collections</option></select></label>{form.role==="READER"?<label className="field">Annual reading goal (books)<input type="number" required min={0} max={1000} step={1} placeholder="12" value={form.readingGoal} onChange={e=>change("readingGoal",e.target.value)}/></label>:<label className="field">Curator specialty<input required maxLength={200} placeholder="For example: science fiction and nature writing" value={form.specialty} onChange={e=>change("specialty",e.target.value)}/></label>}<p className="field-note">Your display name, bio, reviews, collections, and saved books are public. Email and phone are private. <Link href="/privacy" style={{textDecoration:"underline"}}>Privacy policy</Link></p></>}
 {action.error&&<p className="alert error" role="alert">{action.error}</p>}<button className="button" style={{width:"100%",marginTop:16}} type="submit" disabled={action.busy}>{action.busy?"Just a moment...":register?"Create my account":"Sign in"}</button>
 </form><p style={{marginTop:22,fontSize:13,textAlign:"center"}}>{register?"Already part of the circle? ":"New here? "}<Link href={register?"/login":"/register"} style={{textDecoration:"underline"}}>{register?"Sign in":"Create an account"}</Link></p></section>;
}
