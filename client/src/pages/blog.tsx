import { BLOG_POSTS } from "@/data/mock";
import { GooeyText } from "@/components/ui/gooey-text-morphing";
import { Link } from "wouter";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function Blog() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="mb-16 text-center">
          <div className="h-32 mb-4">
            <GooeyText 
              texts={["Insights", "Tutorials", "Thoughts", "Stories"]} 
              textClassName="font-display font-bold text-6xl md:text-8xl"
            />
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Sharing my journey and knowledge in software development.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12 max-w-2xl mx-auto">
          <div className="relative flex-grow">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
            <Input placeholder="Search articles..." className="pl-10 h-12 rounded-full" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {["All", "Django", "React", "Tutorial"].map(tag => (
              <Button key={tag} variant={tag === "All" ? "default" : "outline"} className="rounded-full whitespace-nowrap">
                {tag}
              </Button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {BLOG_POSTS.map((post, index) => (
            <Link key={index} href={`/blog/${post.slug}`}>
              <a className="group block h-full">
                <article className="flex flex-col h-full bg-card rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="aspect-[16/10] overflow-hidden">
                    <img 
                      src={post.image} 
                      alt={post.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <div className="flex flex-wrap gap-2 mb-3">
                      {post.tags.slice(0, 2).map(tag => (
                        <span key={tag} className="text-xs font-semibold text-primary uppercase tracking-wider">
                          {tag}
                        </span>
                      ))}
                    </div>
                    <h2 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                      {post.title}
                    </h2>
                    <p className="text-muted-foreground mb-4 line-clamp-3 flex-grow">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between text-sm text-muted-foreground pt-4 border-t border-border mt-auto">
                      <time>{post.date}</time>
                      <span>{post.readTime}</span>
                    </div>
                  </div>
                </article>
              </a>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
