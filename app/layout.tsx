import type { Metadata } from "next";
import type { ReactNode } from "react";
import Shell from "@/components/Shell";
import "./globals.css";
export const metadata: Metadata = { title: { default: "ShelfCircle — Find your next chapter", template: "%s · ShelfCircle" }, description: "Discover books, share honest reviews, and explore thoughtful collections in a community for curious readers." };
export default function RootLayout({children}:{children:ReactNode}) { return <html lang="en"><body><Shell>{children}</Shell></body></html>; }
