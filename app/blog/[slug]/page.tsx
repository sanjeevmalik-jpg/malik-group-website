import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FaqSection } from "@/components/FaqSection";
import { Container, EmailAddress, JsonLd, PhoneWithText } from "@/components/ui";
import { formatBlogDate, getBlogPost, publishedPosts, readingMinutes, type Inline } from "@/data/blog-posts";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return publishedPosts().map((post) => ({ slug: post.slug }));
}

// Rebuild every five minutes at most, so a scheduled post appears soon after 7:00 AM Eastern.
export const revalidate = 300;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  const meta = pageMeta({
    title: `${post.seoTitle} | Sanjeev Malik`,
    description: post.description,
    path: `/blog/${post.slug}`,
    absolute: true,
  });
  return {
    ...meta,
    openGraph: {
      ...meta.openGraph,
      type: "article",
      publishedTime: post.date,
      authors: [site.agent],
    },
  };
}

function RichText({ parts }: { parts: Inline[] }) {
  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          <span key={index}>{part}</span>
        ) : part.href.startsWith("http") || part.href.startsWith("tel:") || part.href.startsWith("mailto:") ? (
          <a
            key={index}
            href={part.href}
            rel={part.href.startsWith("http") ? "noopener" : undefined}
            className="font-semibold text-navy underline decoration-orange underline-offset-4"
          >
            {part.text}
          </a>
        ) : (
          <Link key={index} href={part.href} className="font-semibold text-navy underline decoration-orange underline-offset-4">
            {part.text}
          </Link>
        ),
      )}
    </>
  );
}

export default async function BlogArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();
  const related = publishedPosts().filter((item) => item.slug !== post.slug);
  const url = `${site.url}/blog/${post.slug}`;

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.date,
          dateModified: post.date,
          mainEntityOfPage: url,
          url,
          author: {
            "@type": "Person",
            name: site.agent,
            honorificSuffix: "MBA, GRI",
            jobTitle: "Broker Associate",
            worksFor: { "@type": "Organization", name: "eXp Realty LLC" },
            url: `${site.url}/about`,
          },
          publisher: {
            "@type": "Organization",
            name: site.name,
            url: site.url,
            logo: { "@type": "ImageObject", url: `${site.url}/sanjeev-malik-real-estate-logo.png` },
          },
        }}
      />
      <header className="border-b border-line bg-white">
        <Container className="py-12 sm:py-16">
          <Breadcrumbs
            items={[
              { name: "Home", path: "/" },
              { name: "Blog", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">{post.category}</p>
          <h1 className="mt-3 max-w-3xl text-4xl leading-[1.15] text-navy sm:text-5xl">{post.title}</h1>
          <p className="mt-5 text-sm font-semibold text-slate">
            {formatBlogDate(post.date)} · {readingMinutes(post)} min read · Sanjeev Malik, MBA, GRI
          </p>
        </Container>
      </header>
      <Container className="grid gap-12 py-12 lg:grid-cols-[minmax(0,1fr)_280px] lg:py-16">
        <article className="min-w-0 max-w-3xl">
          {post.blocks.map((block, index) => {
            if (block.type === "h2") return <h2 key={index} className="mt-10 text-3xl text-navy">{block.text}</h2>;
            if (block.type === "ul") {
              return (
                <ul key={index} className="mt-4 list-disc space-y-2 pl-5 text-lg leading-relaxed text-slate">
                  {block.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              );
            }
            if (block.type === "table") {
              return (
                <div key={index} className="mt-6 max-w-full overflow-x-auto rounded-3xl border border-line bg-white">
                  <table className="w-full text-left text-base">
                    <caption className="border-b border-line px-4 py-3 text-left text-sm font-semibold text-navy">
                      {block.caption}
                    </caption>
                    <thead className="bg-sand text-navy">
                      <tr>
                        {block.headers.map((header) => (
                          <th key={header} scope="col" className="px-4 py-3 font-semibold">
                            {header}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {block.rows.map((row) => (
                        <tr key={row[0]} className="border-t border-line text-slate">
                          {row.map((cell, cellIndex) => (
                            <td key={`${row[0]}-${cellIndex}`} className="px-4 py-3 align-top">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            }
            return (
              <p key={index} className="mt-4 text-lg leading-relaxed text-slate">
                <RichText parts={block.parts} />
              </p>
            );
          })}
          {post.faqs && post.faqs.length > 0 ? (
            <FaqSection items={post.faqs} heading={post.faqHeading ?? "Questions people ask"} />
          ) : null}
          {post.sources.length > 0 ? (
            <section className="mt-12 border-t border-line pt-8">
              <h2 className="text-2xl text-navy">Sources</h2>
              <ul className="mt-4 grid gap-3">
                {post.sources.map((source) => (
                  <li key={source.href}>
                    <a href={source.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy underline decoration-orange underline-offset-4">
                      {source.name}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </article>
        <aside className="h-fit rounded-3xl border border-line bg-white p-6 lg:sticky lg:top-24">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-orange-deep">About the author</p>
          <h2 className="mt-3 text-2xl text-navy">Sanjeev Malik, MBA, GRI</h2>
          <p className="mt-3 leading-relaxed text-slate">
            Broker Associate with eXp Realty LLC. Five consecutive eXp Realty ICON Agent awards. MBA and a master’s degree in engineering. GRI earned in 2016.
          </p>
          <div className="mt-4 grid gap-1">
            <PhoneWithText />
            <EmailAddress />
          </div>
          <div className="mt-4 grid gap-2">
            <Link href="/mortgage#calculator" className="font-semibold text-navy underline decoration-orange underline-offset-4">
              Mortgage calculator
            </Link>
            <a href={site.searchUrl} rel="noopener" className="font-semibold text-navy underline decoration-orange underline-offset-4">
              Search homes
            </a>
          </div>
        </aside>
      </Container>
      {related.length > 0 ? (
        <Container className="pb-16">
          <h2 className="text-2xl text-navy">Related posts</h2>
          <ul className="mt-4 grid gap-4">
            {related.map((item) => (
              <li key={item.slug}>
                <Link href={`/blog/${item.slug}`} className="block rounded-3xl border border-line bg-white p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.14em] text-orange-deep">{item.category}</p>
                  <p className="mt-2 font-display text-2xl text-navy">{item.title}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      ) : null}
    </>
  );
}
