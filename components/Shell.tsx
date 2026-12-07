"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/lib/auth";
import { errorText } from "@/lib/api";
export default function Shell({ children }: { children: ReactNode }) {
  const { user, ready, load, signout } = useAuth();
  const router = useRouter(), pathname = usePathname();
  const [privacy, setPrivacy] = useState(false), [error, setError] = useState("");
  useEffect(() => { void load(); Promise.resolve().then(() => { try { setPrivacy(localStorage.getItem("shelfcircle-privacy-seen") !== "yes"); } catch { setPrivacy(true); } }); }, [load]);
  const links = [["/", "Home"], ["/search", "Discover"], ["/collections", "Collections"], ...(user ? [["/shelf", "My shelf"], ["/profile", "Profile"]] : []), ...(user?.role === "CURATOR" ? [["/studio", "Curator studio"]] : []), ...(user?.role === "MODERATOR" ? [["/moderation", "Moderation"]] : [])];
  return <>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <header className="site-header"><div className="header-inner">
      <Link href="/" className="brand" aria-label="ShelfCircle home"><span className="brand-mark" aria-hidden="true">SC</span><span>ShelfCircle<small>A little more well-read.</small></span></Link>
      <nav aria-label="Main navigation">{links.map(([href,label]) => <Link key={href} href={href} className={pathname === href ? "nav-active" : ""}>{label}</Link>)}</nav>
      <div className={`account-links ${ready && user ? "signed-in" : ""}`}>{ready && user ? <><Link href="/profile" className="account-name" title={`Signed in as ${user.displayName}`} aria-label={`Signed in as ${user.displayName}. View your profile.`}>{user.displayName}</Link><button className="text-button" onClick={() => { void signout().then(() => router.push("/")).catch((cause) => setError(errorText(cause))); }}>Sign out</button></> : <><Link href="/login">Sign in</Link><Link className="button button-small" href="/register">Join the circle</Link></>}</div>
    </div></header>
    <div id="main-content" className="main-wrap">{error && <p className="alert error" role="alert">{error}</p>}{children}</div>
    <footer className="site-footer"><div><strong>ShelfCircle</strong><p>Good books. Thoughtful people. Your next chapter.</p><small>Book information from Open Library. Reader opinions belong to their authors.</small></div><nav aria-label="Footer"><Link href="/about">About & project</Link><Link href="/privacy">Privacy policy</Link><a href="https://openlibrary.org" target="_blank" rel="noreferrer">Open Library ↗</a></nav></footer>
    {privacy && <aside className="privacy-banner" aria-label="Privacy notice"><div><strong>A note on your privacy</strong><p>We use a session cookie to keep you signed in. Reviews, collections, and saved-book lists appear on public profiles; email and phone stay private. <Link href="/privacy">Read the privacy policy.</Link></p></div><button className="button button-small" onClick={() => { try { localStorage.setItem("shelfcircle-privacy-seen", "yes"); } catch {} setPrivacy(false); }}>Got it</button></aside>}
  </>;
}
