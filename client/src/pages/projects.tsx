import { useState } from "react";
import { PROJECTS } from "@/data/mock";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";

export function Projects() {
  const [filter, setFilter] = useState("All");
  const categories = ["All", "Django", "React", "Python", "Full Stack"];

  const filteredProjects = filter === "All" 
    ? PROJECTS 
    : PROJECTS.filter(p => p.tech.some(t => t.includes(filter) || (filter === "Full Stack" && p.tech.length > 3)));

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-12">
        <HandWrittenTitle title="My Projects" subtitle="A showcase of my technical endeavors" />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mt-12 mb-16">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={filter === cat ? "default" : "outline"}
              onClick={() => setFilter(cat)}
              className="rounded-full min-w-[100px]"
            >
              {cat}
            </Button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence>
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                key={project.slug}
                className="group flex flex-col h-full bg-card border border-border rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[16/9] overflow-hidden relative">
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center">
                    <Button variant="secondary" className="rounded-full" asChild>
                      <Link href={`/projects/${project.slug}`}>View Details</Link>
                    </Button>
                  </div>
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map(t => (
                      <span key={t} className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground font-medium">
                        {t}
                      </span>
                    ))}
                  </div>
                  
                  <h3 className="text-2xl font-bold mb-2 group-hover:text-primary transition-colors">
                    <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                  </h3>
                  
                  <p className="text-muted-foreground line-clamp-3 mb-4 flex-grow">
                    {project.description}
                  </p>
                  
                  <div className="pt-4 mt-auto border-t border-border flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Nov 2024</span>
                    <Link href={`/projects/${project.slug}`}>
                      <a className="font-medium hover:text-primary hover:underline">Read Case Study</a>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
