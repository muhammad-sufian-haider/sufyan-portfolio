import Link from "next/link";
import SectionWrapper from "@/components/shared/SectionWrapper";
import SectionHeading from "@/components/shared/SectionHeading";
import { FadeUp, StaggerContainer, StaggerItem } from "@/components/motion/FadeUp";

// Placeholder blog posts — replace with real MDX content when posts are written
const placeholderPosts = [
  {
    slug: "hello-world",
    title: "Building a Churn Prediction Pipeline with Streamlit",
    summary: "How I built a production-grade ML dashboard from scratch — feature engineering, SMOTE balancing, and deploying to Streamlit Cloud.",
    publishedAt: "2024-11-01",
    readingTime: 7,
    tags: ["Machine Learning", "Streamlit"],
    accent: "#22e1ff",
  },
  {
    slug: "second-post",
    title: "Exploratory Data Analysis: The Underrated Superpower",
    summary: "EDA is not just cleaning data — it's building intuition. Here's my systematic approach to understanding any new dataset in under an hour.",
    publishedAt: "2024-09-15",
    readingTime: 6,
    tags: ["EDA", "Data Science"],
    accent: "#f59e0b",
  },
];

export default function Blog() {
  return (
    <SectionWrapper id="blog">
      <FadeUp>
        <SectionHeading title="Blog" subtitle="Thoughts, tutorials & deep dives" />
      </FadeUp>

      <StaggerContainer className="grid gap-6 md:grid-cols-2">
        {placeholderPosts.map((post, i) => (
          <StaggerItem key={post.slug} index={i}>
            <Link
              href={`/blog/${post.slug}`}
              className="group block glass rounded-2xl overflow-hidden card-hover"
            >
              {/* Top accent bar */}
              <div
                className="h-1 w-full"
                style={{ background: `linear-gradient(90deg, ${post.accent}44, ${post.accent})` }}
              />

              <div className="p-6">
                {/* Tags */}
                <div className="mb-3 flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span key={tag} className="tag-chip">{tag}</span>
                  ))}
                </div>

                <h3
                  className="text-base font-bold text-foreground leading-snug group-hover:text-primary transition-colors"
                  style={{ fontFamily: "var(--font-space-grotesk)" }}
                >
                  {post.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{post.summary}</p>

                <div className="mt-4 flex items-center justify-between">
                  <p className="font-mono text-xs text-muted-foreground">
                    {post.publishedAt} · {post.readingTime} min read
                  </p>
                  <span className="text-xs font-semibold transition-colors" style={{ color: post.accent }}>
                    Read →
                  </span>
                </div>
              </div>
            </Link>
          </StaggerItem>
        ))}
      </StaggerContainer>

      <FadeUp delay={0.3}>
        <div className="mt-8 text-center">
          <Link href="#" className="text-sm font-semibold text-muted-foreground transition hover:text-primary">
            View All Posts →
          </Link>
        </div>
      </FadeUp>
    </SectionWrapper>
  );
}
