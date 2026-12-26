import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Container, PageHero } from "@/components/ui";
import { formatBlogDate, publishedPosts, readingMinutes } from "@/data/blog-posts";
import { pageMeta } from "@/lib/seo";

// Rebuild every five minutes at most, so a scheduled post appears soon after 7:00 AM Eastern.
export const revalidate = 300;

export const metadata = pageMeta({
  title: "Orlando Housing Market Blog | Sanjeev Malik",
  description:
    "Orlando and Central Florida notes for buyers and sellers, including cited market reports and a practical Vastu 101 guide. No invented statistics.",
  path: "/blog",
  absolute: true,
});

export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Central Florida notes for buyers and sellers."
        before={<Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }]} />}
      >
        <p>
          Short articles on market reports, buying and selling, and practical questions that come up on a home tour. Figures are cited. They are not a forecast or a promise about a particular house.
        </p>
      </PageHero>
      <Container className="py-12 sm:py-16">
        <ul className="grid gap-6">
          {publishedPosts().map((post) => (
            <li key={post.slug}>
              <article className="overflow-hidden rounded-3xl border border-line bg-white">
                <div className="border-b border-line bg-navy px-6 py-8 text-white sm:px-8">
                  <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange">{post.category}</p>
                  <h2 className="mt-3 max-w-3xl font-display text-3xl text-white sm:text-4xl">
                    <Link href={`/blog/${post.slug}`} className="underline-offset-4 hover:underline">
                      {post.title}
                    </Link>
                  </h2>
                </div>
                <div className="p-6 sm:p-8">
                  <p className="text-sm font-semibold text-slate">
                    {formatBlogDate(post.date)} · {readingMinutes(post)} min read
                  </p>
                  <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate">{post.summary}</p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="mt-5 inline-flex min-h-11 items-center font-semibold text-navy underline decoration-orange underline-offset-4"
                  >
                    Read the article
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
