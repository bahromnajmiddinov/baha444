import { Timeline } from "@/components/ui/timeline";
import { HandWrittenTitle } from "@/components/ui/hand-writing-text";
import { TIMELINE_DATA } from "@/data/mock";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";
import { Link } from "wouter";

export function About() {
  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <HandWrittenTitle title="About Me" subtitle="My journey through code and creativity" />
          
          <div className="mt-8 text-lg text-muted-foreground leading-relaxed">
            <p className="mb-6">
              I'm a passionate Full Stack Developer with a deep love for building scalable, 
              high-performance web applications. With a strong foundation in Python and Django, 
              I've spent the last 5 years crafting digital solutions that solve real-world problems.
            </p>
            <p>
              When I'm not coding, you can find me exploring the mountains of Uzbekistan, 
              contributing to open-source projects, or experimenting with new technologies.
            </p>
          </div>
          
          <div className="flex justify-center gap-4 mt-8">
            <Button size="lg" className="rounded-full gap-2">
              <Download size={18} />
              Download Resume
            </Button>
            <Button size="lg" variant="outline" className="rounded-full gap-2" asChild>
              <Link href="/contact">
                <Mail size={18} />
                Get in Touch
              </Link>
            </Button>
          </div>
        </div>

        <Timeline data={TIMELINE_DATA.map(item => ({
          title: item.title,
          content: (
            <div>
              <p className="text-neutral-800 dark:text-neutral-200 text-base md:text-lg font-normal mb-4">
                {item.content}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {/* Mock images for timeline entries */}
                 <div className="h-32 bg-muted/50 rounded-lg animate-pulse" />
                 <div className="h-32 bg-muted/50 rounded-lg animate-pulse" />
              </div>
            </div>
          )
        }))} />
      </div>
    </div>
  );
}
