import type { Metadata } from "next";
import Link from "next/link";
import { WritingsList } from "@/components/writings-list";

export const metadata: Metadata = {
  title: "Writings — Digital Crib",
  alternates: { canonical: "/writings" },
  robots: { index: false },
};

export default function WritingsPage() {
  return (
    <main className="writing-page">
      <Link className="writing-back" href="/">Digital Crib</Link>
      <h1>Writings</h1>
      <WritingsList />
    </main>
  );
}
