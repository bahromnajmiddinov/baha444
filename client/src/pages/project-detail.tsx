import { useRoute, Link } from "wouter";
import { PROJECTS } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ExternalLink, Github, Calendar, Layers } from "lucide-react";
import NotFound from "@/pages/not-found";
import { motion } from "framer-motion";

export function ProjectDetail() {
  const [match, params] = useRoute("/projects/:slug");
  
  if (!match) return <NotFound />;
  
  const project = PROJECTS.find(p => p.slug === params.slug);
  
  if (!project) return <NotFound />;

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Button variant="ghost" className="mb-8 pl-0 hover:pl-2 transition-all group" asChild>
          <Link href="/projects">
            <ArrowLeft className="mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Projects
          </Link>
        </Button>

        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 text-foreground">
              {project.title}
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              {project.description}
            </p>
            
            <div className="flex flex-wrap gap-4 mb-8">
              <Button size="lg" className="rounded-full gap-2">
                <ExternalLink size={18} />
                Live Demo
              </Button>
              <Button size="lg" variant="outline" className="rounded-full gap-2">
                <Github size={18} />
                View Code
              </Button>
            </div>
            
            <div className="grid grid-cols-2 gap-6 border-t border-border pt-8">
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                  <Calendar size={16} /> Timeline
                </h3>
                <p className="font-medium">3 Months (2024)</p>
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-sm font-semibold text-muted-foreground mb-2">
                  <Layers size={16} /> Role
                </h3>
                <p className="font-medium">Lead Developer</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl overflow-hidden border border-border shadow-2xl"
          >
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
          </motion.div>
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto">
          <div className="prose prose-lg dark:prose-invert max-w-none">
            <h2>Overview</h2>
            <p>{project.fullDescription}</p>
            
            <h2>Tech Stack</h2>
            <div className="flex flex-wrap gap-3 not-prose my-6">
              {project.tech.map(t => (
                <span key={t} className="px-4 py-2 rounded-lg bg-muted border border-border font-medium">
                  {t}
                </span>
              ))}
            </div>
            
            <h2>Key Features</h2>
            <ul>
              <li>Real-time data processing with WebSockets</li>
              <li>Role-based access control (RBAC)</li>
              <li>Responsive design optimized for all devices</li>
              <li>Automated CI/CD pipeline</li>
            </ul>
            
            <div className="my-12 p-8 bg-muted/30 rounded-2xl border-l-4 border-primary">
              <h3 className="mt-0">Challenge & Solution</h3>
              <p>
                The biggest challenge was handling the high volume of concurrent connections. 
                We solved this by implementing a Redis-backed Pub/Sub architecture...
              </p>
            </div>
            
            <h2>Gallery</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 not-prose">
              <div className="aspect-video bg-muted rounded-xl border border-border flex items-center justify-center text-muted-foreground">Screenshot 1</div>
              <div className="aspect-video bg-muted rounded-xl border border-border flex items-center justify-center text-muted-foreground">Screenshot 2</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
