import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { MDXRemote } from "next-mdx-remote/rsc";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/lib/content/blog";
import { readingTime } from "@/lib/utils";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

const mdxComponents = {
  h2: (props: any) => (
    <h2 className="mt-10 font-display text-2xl text-ivory" {...props} />
  ),
  p: (props: any) => (
    <p className="mt-4 font-body text-[15px] leading-relaxed text-ivory/80" {...props} />
  ),
  pre: (props: any) => (
    <pre
      className="mt-4 overflow-x-auto rounded-xl border border-line bg-charcoal p-4 font-mono text-[13px] text-gold-light"
      {...props}
    />
  ),
  code: (props: any) => <code className="font-mono" {...props} />,
  strong: (props: any) => <strong className="font-semibold text-ivory" {...props} />,
};

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const meta = blogPosts.find((p) => p.slug === params.slug);
  if (!meta) return notFound();

  const filePath = path.join(process.cwd(), "content/blog", `${params.slug}.mdx`);
  const raw = fs.existsSync(filePath) ? fs.readFileSync(filePath, "utf8") : "";
  const { content } = matter(raw);
  const minutes = readingTime(content);

  const related = blogPosts.filter((p) => p.slug !== meta.slug && p.category === meta.category).slice(0, 2);

  return (
    <article className="min-h-screen bg-obsidian px-6 pb-28 pt-36 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3">
          <span className="rounded-full border border-gold/30 px-3 py-1 font-mono text-[10px] uppercase text-gold-light">
            {meta.category}
          </span>
          <span className="font-mono text-[11px] text-stone">{meta.date}</span>
          <span className="font-mono text-[11px] text-stone">
            · {minutes} min read
          </span>
        </div>

        <h1 className="mt-5 font-display text-4xl italic text-ivory sm:text-5xl">
          {meta.titleEn}
        </h1>

        <div className="mt-3 flex flex-wrap gap-2">
          {meta.tags.map((tag) => (
            <span key={tag} className="font-mono text-[11px] text-gold-dim">
              #{tag}
            </span>
          ))}
        </div>

        <div className="divider-contour my-10" />

        <div className="prose prose-invert prose-sm max-w-none sm:prose-base prose-headings:font-display prose-p:font-body prose-p:text-ivory/80">
          {content ? <MDXRemote source={content} components={mdxComponents} /> : null}
        </div>

        <div className="mt-14 flex flex-wrap gap-3">
          <span className="font-mono text-[11px] uppercase tracking-widest text-stone">
            Share:
          </span>
          {["Twitter", "LinkedIn", "WhatsApp"].map((platform) => (
            <button
              key={platform}
              className="rounded-full border border-line px-4 py-1.5 font-mono text-[11px] text-stone hover:border-gold/40 hover:text-gold-light"
            >
              {platform}
            </button>
          ))}
        </div>

        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-display text-2xl text-ivory">Related Articles</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/blog/${r.slug}`}
                  className="rounded-xl2 border border-line p-5 hover:border-gold/30"
                >
                  <h3 className="font-display text-lg text-ivory">{r.titleEn}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
