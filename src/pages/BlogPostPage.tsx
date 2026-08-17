import { useEffect } from "react";
import { ArrowLeft, Calendar } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { sanityClient, imgSrc } from "@/lib/sanity";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const POST_QUERY = `*[_type == "post" && slug.current == $slug][0]{
  _id, title, excerpt, publishedAt, coverImage, body,
  "slug": slug.current,
  "author": author->{name, role, image},
  "categories": categories[]->{_id, title}
}`;

const components: PortableTextComponents = {
  block: {
    h2: ({ children }) => <h2 className="text-2xl md:text-3xl font-bold mt-12 mb-4">{children}</h2>,
    h3: ({ children }) => <h3 className="text-xl md:text-2xl font-bold mt-8 mb-3">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="border-l-4 border-accent pl-6 my-8 text-xl italic text-muted-foreground">
        {children}
      </blockquote>
    ),
    normal: ({ children }) => <p className="text-lg leading-relaxed mb-6">{children}</p>,
  },
  list: {
    bullet: ({ children }) => <ul className="list-disc pl-6 mb-6 space-y-2 text-lg">{children}</ul>,
    number: ({ children }) => <ol className="list-decimal pl-6 mb-6 space-y-2 text-lg">{children}</ol>,
  },
  marks: {
    link: ({ children, value }) => (
      <a href={value?.href} target="_blank" rel="noreferrer" className="text-primary underline underline-offset-4">
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => (
      <figure className="my-10">
        <img src={imgSrc(value, 1200)} alt={value?.alt || ""} className="w-full rounded-xl" loading="lazy" />
      </figure>
    ),
  },
};

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";

const BlogPostPage = () => {
  const { slug } = useParams();

  const { data: post, isLoading } = useQuery({
    queryKey: ["post", slug],
    queryFn: () => sanityClient.fetch<any>(POST_QUERY, { slug }),
    enabled: !!slug,
  });

  useEffect(() => {
    if (post?.title) {
      document.title = `${post.title} | I.K. Frimpong Construction`;
    }
  }, [post?.title]);

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-12 bg-gradient-hero text-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <Link
            to="/blog"
            className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors group"
          >
            <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            All articles
          </Link>
          {isLoading ? (
            <div className="h-12 w-2/3 bg-white/10 rounded animate-pulse" />
          ) : post ? (
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              {post.categories?.length > 0 && (
                <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
                  {post.categories.map((c: any) => c.title).join(" · ")}
                </span>
              )}
              <h1 className="mt-4 text-3xl md:text-5xl font-bold leading-tight">{post.title}</h1>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-white/70">
                <span className="inline-flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  {formatDate(post.publishedAt)}
                </span>
                {post.author?.name && <span>By {post.author.name}</span>}
              </div>
            </motion.div>
          ) : (
            <h1 className="text-3xl font-bold">Article not found</h1>
          )}
        </div>
      </section>

      {post && (
        <article className="py-16">
          <div className="container mx-auto px-4 max-w-3xl">
            {post.coverImage && (
              <img
                src={imgSrc(post.coverImage, 1400, 800)}
                alt={post.title}
                className="w-full rounded-xl mb-12"
              />
            )}
            {post.excerpt && (
              <p className="text-xl text-muted-foreground mb-10 leading-relaxed">{post.excerpt}</p>
            )}
            {post.body && <PortableText value={post.body} components={components} />}
          </div>
        </article>
      )}

      <Footer />
    </div>
  );
};

export default BlogPostPage;