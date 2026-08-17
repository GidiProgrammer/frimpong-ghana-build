import { useState } from "react";
import { ArrowLeft, Calendar, Filter } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { sanityClient, imgSrc } from "@/lib/sanity";
import { Button } from "@/components/ui/button";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const POSTS_QUERY = `*[_type == "post" && defined(slug.current)] | order(publishedAt desc){
  _id, title, excerpt, publishedAt, coverImage, featured,
  "slug": slug.current,
  "author": author->{name, role},
  "categories": categories[]->{_id, title}
}`;

const formatDate = (value?: string) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
    : "";

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const { data: posts, isLoading } = useQuery({
    queryKey: ["posts"],
    queryFn: () => sanityClient.fetch<any[]>(POSTS_QUERY),
  });

  const categories = [
    "All",
    ...Array.from(new Set(posts?.flatMap((p) => p.categories?.map((c: any) => c.title) ?? []) ?? [])),
  ];

  const filtered =
    selectedCategory === "All"
      ? posts
      : posts?.filter((p) => p.categories?.some((c: any) => c.title === selectedCategory));

  const [lead, ...rest] = filtered ?? [];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-16 bg-gradient-hero text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <Link
              to="/"
              className="inline-flex items-center text-white/80 hover:text-white mb-6 transition-colors group"
            >
              <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
              Back to Home
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              News &amp; <span className="text-accent">Insights</span>
            </h1>
            <p className="text-xl text-white/80">
              Updates from our sites, project stories and perspectives on the construction industry.
            </p>
          </motion.div>
        </div>
      </section>

      {categories.length > 1 && (
        <section className="py-8 bg-secondary border-b border-border">
          <div className="container mx-auto px-4">
            <div className="flex items-center gap-4 overflow-x-auto pb-2">
              <Filter className="h-5 w-5 text-muted-foreground flex-shrink-0" />
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="whitespace-nowrap"
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-20">
        <div className="container mx-auto px-4">
          {isLoading ? (
            <div className="grid md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="h-80 rounded-xl bg-muted animate-pulse" />
              ))}
            </div>
          ) : !filtered?.length ? (
            <p className="text-center text-muted-foreground py-16">
              No articles published yet. Check back soon.
            </p>
          ) : (
            <>
              <motion.article
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="mb-16"
              >
                <Link
                  to={`/blog/${lead.slug}`}
                  className="grid lg:grid-cols-2 gap-10 items-center group"
                >
                  <div className="overflow-hidden rounded-xl aspect-[4/3] bg-muted">
                    <img
                      src={imgSrc(lead.coverImage, 1200, 900)}
                      alt={lead.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="eager"
                    />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-accent font-semibold">
                      Latest Story
                    </span>
                    <h2 className="mt-4 text-3xl md:text-4xl font-bold leading-tight group-hover:text-primary transition-colors">
                      {lead.title}
                    </h2>
                    <p className="mt-4 text-lg text-muted-foreground">{lead.excerpt}</p>
                    <div className="mt-6 flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="inline-flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        {formatDate(lead.publishedAt)}
                      </span>
                      {lead.author?.name && <span>By {lead.author.name}</span>}
                    </div>
                  </div>
                </Link>
              </motion.article>

              {rest.length > 0 && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {rest.map((post, i) => (
                    <motion.article
                      key={post._id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: i * 0.05 }}
                      className="group"
                    >
                      <Link to={`/blog/${post.slug}`}>
                        <div className="overflow-hidden rounded-xl aspect-[16/10] bg-muted mb-5">
                          <img
                            src={imgSrc(post.coverImage, 800, 500)}
                            alt={post.title}
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            loading="lazy"
                          />
                        </div>
                        <h3 className="text-xl font-bold leading-snug group-hover:text-primary transition-colors">
                          {post.title}
                        </h3>
                        <p className="mt-2 text-muted-foreground line-clamp-3">{post.excerpt}</p>
                        <span className="mt-4 inline-flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-4 w-4" />
                          {formatDate(post.publishedAt)}
                        </span>
                      </Link>
                    </motion.article>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPage;