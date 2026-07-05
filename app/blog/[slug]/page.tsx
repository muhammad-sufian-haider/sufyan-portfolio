import Link from "next/link";

interface Props {
  params: Promise<{ slug: string }>;
}

// Placeholder slugs — replaced with real MDX posts in Part 4
export async function generateStaticParams() {
  return [{ slug: "hello-world" }, { slug: "second-post" }];
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;

  return (
    <main className="mx-auto max-w-3xl px-6 py-32">
      <Link href="/#blog" className="text-sm text-gray-500 underline">
        ← Back to Blog
      </Link>

      {/* Cover image placeholder */}
      <div className="my-8 h-52 w-full rounded-2xl bg-gray-200" />

      {/* Metadata */}
      <p className="text-xs text-gray-400">[Date] · [X] min read</p>

      {/* Title */}
      <h1 className="mt-2 text-4xl font-bold">[Blog Post Title for {slug}]</h1>

      {/* Tags */}
      <div className="mt-3 flex gap-2">
        {["[Tag A]", "[Tag B]"].map((tag) => (
          <span key={tag} className="rounded-full bg-gray-100 px-3 py-1 text-xs">
            {tag}
          </span>
        ))}
      </div>

      {/* MDX content placeholder */}
      <article className="prose mt-10">
        <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        <p>
          Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
          veniam.
        </p>
        <p>[Full MDX content renders here in Part 4]</p>
      </article>
    </main>
  );
}
