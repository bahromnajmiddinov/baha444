import { useRoute, Link } from "wouter";
import { BLOG_POSTS } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Clock, Share2, Linkedin, Twitter, Facebook } from "lucide-react";
import NotFound from "@/pages/not-found";

export function BlogPost() {
  const [match, params] = useRoute("/blog/:slug");
  
  if (!match) return <NotFound />;
  
  const post = BLOG_POSTS.find(p => p.slug === params.slug);
  
  if (!post) return <NotFound />;

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4">
        {/* Back Button */}
        <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all group" asChild>
          <Link href="/blog">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Blog
          </Link>
        </Button>

        {/* Header */}
        <header className="mb-12">
          <div className="flex flex-wrap gap-2 mb-6">
            {post.tags.map(tag => (
              <span key={tag} className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {tag}
              </span>
            ))}
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 text-foreground leading-tight">
            {post.title}
          </h1>
          
          <div className="flex items-center gap-6 text-muted-foreground border-b border-border pb-8">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-muted overflow-hidden">
                <img src="https://github.com/shadcn.png" alt="Author" className="w-full h-full object-cover" />
              </div>
              <span className="font-medium text-foreground">Alex Developer</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={18} />
              <time>{post.date}</time>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={18} />
              <span>{post.readTime}</span>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-12">
          {/* Main Content */}
          <article className="prose prose-lg dark:prose-invert max-w-none">
            <div className="rounded-2xl overflow-hidden mb-8">
              <img src={post.image} alt={post.title} className="w-full object-cover" />
            </div>
            <p className="lead text-xl text-muted-foreground mb-8 font-serif italic">
              {post.excerpt}
            </p>
            
            <h2>Introduction</h2>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            
            <h3>Why Optimization Matters</h3>
            <p>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            
            <pre className="bg-muted p-4 rounded-lg overflow-x-auto">
              <code>{`# Example Code
def optimized_query():
    return Project.objects.select_related('category').all()`}</code>
            </pre>
            
            <blockquote>
              "Premature optimization is the root of all evil" -- Donald Knuth
            </blockquote>
            
            <h2>Conclusion</h2>
            <p>
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam.
            </p>
          </article>

          {/* Sidebar */}
          <aside className="hidden lg:block w-16">
            <div className="sticky top-32 flex flex-col gap-4">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest text-center mb-2">Share</p>
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
                <Twitter size={20} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
                <Linkedin size={20} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
                <Facebook size={20} />
              </Button>
              <Button variant="outline" size="icon" className="rounded-full w-12 h-12">
                <Share2 size={20} />
              </Button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
