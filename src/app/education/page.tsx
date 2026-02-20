
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  PlayCircle, 
  BookOpen, 
  Search,
  Filter,
  ArrowRight
} from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "@/components/ui/input";

const ARTICLES = [
  {
    title: "The Basics of Soil Health",
    desc: "Understand the microscopic world beneath your feet and how to keep it thriving.",
    category: "Basics",
    type: "Article",
    image: PlaceHolderImages.find(img => img.id === "education-soil")?.imageUrl,
    time: "8 min read"
  },
  {
    title: "Advanced Biodiversity Management",
    desc: "How to integrate diverse plant species to create a self-sustaining ecosystem.",
    category: "Advanced",
    type: "Video",
    image: PlaceHolderImages.find(img => img.id === "education-biodiversity")?.imageUrl,
    time: "15 min video"
  },
  {
    title: "Organic Pest Control 101",
    desc: "Stop using chemicals. Learn which beneficial insects are your best friends.",
    category: "Basics",
    type: "Article",
    image: PlaceHolderImages.find(img => img.id === "natural-pest-control")?.imageUrl,
    time: "5 min read"
  }
];

export default function EducationPage() {
  const courseImage = PlaceHolderImages.find(img => img.id === "education-biodiversity")?.imageUrl;

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div className="max-w-xl">
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Education Center</h1>
          <p className="text-muted-foreground mt-2">
            Expand your knowledge with our curated resources on sustainable agriculture and permaculture principles.
          </p>
        </div>
        <div className="w-full md:w-auto flex flex-col sm:flex-row gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search topics..." className="pl-9 w-full sm:w-[250px]" />
          </div>
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" />
            Filter
          </Button>
        </div>
      </header>

      <section>
        <h2 className="text-2xl font-bold font-headline mb-6">Latest Resources</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ARTICLES.map((item, i) => (
            <Card key={i} className="group overflow-hidden flex flex-col border-none shadow-sm hover:shadow-md transition-shadow bg-card">
              <div className="relative h-48 w-full bg-muted">
                {item.image && (
                  <Image 
                    src={item.image} 
                    alt={item.title} 
                    fill 
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                )}
                <div className="absolute top-4 left-4">
                  <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-primary font-bold">
                    {item.category}
                  </Badge>
                </div>
                {item.type === "Video" && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                    <PlayCircle className="w-12 h-12 text-white" />
                  </div>
                )}
              </div>
              <CardHeader className="flex-1">
                <div className="flex items-center gap-2 text-xs font-bold text-accent uppercase tracking-wider mb-2">
                  <BookOpen className="w-3 h-3" />
                  {item.type} • {item.time}
                </div>
                <CardTitle className="leading-tight group-hover:text-primary transition-colors">{item.title}</CardTitle>
                <CardDescription className="line-clamp-2 mt-2">{item.desc}</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <Button variant="ghost" className="w-full justify-between hover:bg-primary/5 hover:text-primary p-0 h-auto py-2">
                  <span className="font-bold">Read More</span>
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-accent/10 rounded-2xl p-8 border border-accent/20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div>
            <h2 className="text-3xl font-bold font-headline text-primary mb-4">PlanetCare Certified Course</h2>
            <p className="text-muted-foreground mb-6">
              Our comprehensive 6-week program covers everything from site planning to regenerative harvesting. Earn a master badge and join our global network of sustainable experts.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button className="font-bold px-8 bg-primary hover:bg-primary/90">Enroll Now</Button>
              <Button variant="outline" className="font-bold border-primary text-primary">View Curriculum</Button>
            </div>
          </div>
          <div className="relative h-64 lg:h-80 w-full rounded-xl overflow-hidden shadow-xl rotate-1 bg-muted">
             {courseImage && (
               <Image 
                src={courseImage} 
                alt="Course cover" 
                fill 
                className="object-cover"
               />
             )}
             <div className="absolute inset-0 bg-gradient-to-tr from-primary/40 to-transparent" />
          </div>
        </div>
      </section>
    </div>
  );
}
