import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { writings } from "@/writings";
import { FirstArticle } from "./first-article";

type WritingPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return writings.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WritingPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = writings.find((item) => item.slug === slug);
  if (!post) notFound();

  return {
    title: `${post.title} — Digital Crib`,
    description: post.description,
    alternates: { canonical: `/writings/${post.slug}` },
    robots: { index: false },
  };
}

export default async function WritingPage({ params }: WritingPageProps) {
  const { slug } = await params;
  const post = writings.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main className="writing-page">
      <Link className="writing-back" href="/writings">Back to writings</Link>
      <article className="writing-article">
        <h1>{post.title}</h1>
        {post.slug === "post-1" ? (
          <>
            <p className="writing-byline">Purav Kumar · <time dateTime="2026-12-16">Sep 16, 2025</time> · 3 min read</p>
            <div className="writing-cover">
              <Image src={post.image} alt="" fill sizes="(max-width: 712px) calc(100vw - 32px), 680px" />
            </div>
            <FirstArticle />
          </>
        ) : <p>Full article coming soon.</p>}
      </article>
    </main>
  );
}
