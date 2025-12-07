import { ContainerScroll } from "@/components/ui/container-scroll-animation";
import { TextRoll } from "@/components/ui/text-roll";
import { TextRotate } from "@/components/ui/text-rotate";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";
import { Button } from "@/components/ui/button";
import { PROJECTS, BLOG_POSTS } from "@/data/mock";
import { Link } from "wouter";
import { ArrowRight, Code, Database, Globe, Server } from "lucide-react";
import { motion } from "framer-motion";

export function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative pt-20 pb-0 overflow-hidden">
        <ContainerScroll
          titleComponent={
            <div className="flex flex-col items-center justify-center gap-4 mb-10">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium border border-primary/20">
                  Full Stack Developer
                </span>
              </div>
              <h1 className="text-5xl md:text-8xl font-display font-bold text-foreground tracking-tighter">
                <TextRoll className="block">Building Digital</TextRoll>
                <span className="text-muted-foreground block mt-2">Experiences</span>
              </h1>
              <div className="text-xl md:text-2xl text-muted-foreground font-light mt-4 flex items-center gap-2">
                Specializing in
                <TextRotate
                  texts={[
                    "Django & Python",
                    "React & Next.js",
                    "PostgreSQL",
                    "System Design",
                    "Cloud Architecture"
                  ]}
                  mainClassName="text-primary font-medium"
                  staggerFrom="last"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  exit={{ y: "-120%" }}
                  staggerDuration={0.025}
                  splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                  transition={{ type: "spring", damping: 30, stiffness: 400 }}
                  rotationInterval={2000}
                />
              </div>
              
              <div className="flex gap-4 mt-8">
                <Button size="lg" className="rounded-full text-lg px-8" asChild>
                  <Link href="/projects">View Work</Link>
                </Button>
                <Button size="lg" variant="outline" className="rounded-full text-lg px-8" asChild>
                  <Link href="/contact">Contact Me</Link>
                </Button>
              </div>
            </div>
          }
        >
          <img
            src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
            alt="hero"
            className="mx-auto rounded-2xl object-cover h-full object-left-top w-full"
            draggable={false}
          />
        </ContainerScroll>
      </section>

      {/* Skills Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <HandWrittenTitle title="Technical Expertise" subtitle="My toolbelt for building robust applications" />
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16 max-w-5xl mx-auto">
            {[
              { icon: <Code size={32} />, title: "Frontend", skills: "React, Next.js, Tailwind, TypeScript" },
              { icon: <Server size={32} />, title: "Backend", skills: "Django, FastAPI, Node.js, Python" },
              { icon: <Database size={32} />, title: "Database", skills: "PostgreSQL, Redis, MongoDB" },
              { icon: <Globe size={32} />, title: "DevOps", skills: "Docker, AWS, CI/CD, Linux" },
            ].map((skill, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-card border border-border p-6 rounded-2xl hover:shadow-lg transition-all hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
                  {skill.icon}
                </div>
                <h3 className="text-xl font-bold mb-2">{skill.title}</h3>
                <p className="text-muted-foreground text-sm">{skill.skills}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Selected Projects */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-display font-bold mb-4">Selected Work</h2>
            <p className="text-muted-foreground max-w-md">
              A collection of projects showcasing my expertise in full-stack development.
            </p>
          </div>
          <Button variant="ghost" asChild className="hidden md:flex gap-2 group">
            <Link href="/projects">
              View all projects <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS.slice(0, 3).map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-2xl border border-border bg-card"
            >
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                />
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.slice(0, 3).map((t) => (
                    <span key={t} className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground font-medium">
                      {t}
                    </span>
                  ))}
                </div>
                <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="text-muted-foreground text-sm line-clamp-2">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" asChild className="w-full">
            <Link href="/projects">View all projects</Link>
          </Button>
        </div>
      </section>

      {/* Latest Blog Posts */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-display font-bold mb-12 text-center">Latest Insights</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {BLOG_POSTS.map((post, index) => (
              <Link key={index} href={`/blog/${post.slug}`}>
                <a className="group block">
                  <article className="h-full flex flex-col">
                    <div className="mb-4 overflow-hidden rounded-xl aspect-[4/3]">
                      <img 
                        src={post.image} 
                        alt={post.title} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground mb-3">
                      <time>{post.date}</time>
                      <span>•</span>
                      <span>{post.readTime}</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-muted-foreground text-sm line-clamp-2">
                      {post.excerpt}
                    </p>
                  </article>
                </a>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
