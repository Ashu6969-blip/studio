
"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  Trophy, 
  ArrowRight, 
  Sprout, 
  Droplets, 
  Zap,
  TrendingUp
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Dashboard() {
  const [stats, setStats] = useState({
    points: 450,
    level: 3,
    nextLevel: 600,
    tasksCompleted: 12
  });

  const featuredTask = {
    id: "task-1",
    title: "Composting Hero",
    desc: "Start a small composting pile for your organic waste.",
    points: 50,
    image: PlaceHolderImages.find(img => img.id === "composting")?.imageUrl
  };

  return (
    <div className="space-y-8 animate-fade-in">
      <header>
        <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">Welcome back, Farmer!</h1>
        <p className="text-muted-foreground mt-1">You're making a real difference for the planet today.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-primary text-primary-foreground overflow-hidden">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Total Impact Points</CardTitle>
            <div className="text-4xl font-bold">{stats.points}</div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between text-xs opacity-90">
                <span>Level {stats.level}</span>
                <span>{stats.nextLevel} pts for Level {stats.level + 1}</span>
              </div>
              <Progress value={(stats.points / stats.nextLevel) * 100} className="h-2 bg-white/20" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <Trophy className="w-4 h-4 text-accent" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent className="flex gap-2 flex-wrap">
            <Badge variant="secondary" className="px-3 py-1 bg-accent/10 text-accent border-accent/20">Tree Planter</Badge>
            <Badge variant="secondary" className="px-3 py-1 bg-accent/10 text-accent border-accent/20">Water Wise</Badge>
            <Badge variant="secondary" className="px-3 py-1 bg-accent/10 text-accent border-accent/20">Soil Keeper</Badge>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm font-medium">
              <TrendingUp className="w-4 h-4 text-primary" />
              Weekly Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground">You completed <span className="font-bold text-foreground">3 tasks</span> this week. Keep going!</p>
             <div className="mt-4 flex items-center gap-2">
                <div className="h-8 w-1 bg-primary rounded-full" />
                <div className="h-12 w-1 bg-primary rounded-full" />
                <div className="h-6 w-1 bg-muted rounded-full" />
                <div className="h-10 w-1 bg-primary rounded-full" />
                <div className="h-4 w-1 bg-muted rounded-full" />
                <div className="h-2 w-1 bg-muted rounded-full" />
                <div className="h-2 w-1 bg-muted rounded-full" />
             </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold font-headline">Recommended Task</h2>
            <Link href="/tasks" className="text-primary text-sm font-medium flex items-center gap-1 hover:underline">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <Card className="overflow-hidden group cursor-pointer transition-all hover:shadow-lg">
            <div className="relative h-48 w-full bg-muted">
              {featuredTask.image && (
                <Image 
                  src={featuredTask.image} 
                  alt={featuredTask.title} 
                  fill 
                  className="object-cover transition-transform group-hover:scale-105"
                  data-ai-hint="sustainable farming composting"
                />
              )}
              <div className="absolute top-4 right-4 bg-accent text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                +{featuredTask.points} Points
              </div>
            </div>
            <CardHeader>
              <CardTitle className="group-hover:text-primary transition-colors">{featuredTask.title}</CardTitle>
              <CardDescription>{featuredTask.desc}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link href="/tasks">
                <Button className="w-full">Submit Verification</Button>
              </Link>
            </CardContent>
          </Card>
        </section>

        <section className="space-y-4">
          <h2 className="text-2xl font-bold font-headline">Quick Education</h2>
          <div className="space-y-3">
            {[
              { title: "The Power of Permaculture", time: "5 min read", icon: Sprout },
              { title: "Conserving Every Drop", time: "3 min read", icon: Droplets },
              { title: "Energy Efficient Farming", time: "6 min video", icon: Zap },
            ].map((tip, i) => (
              <Card key={i} className="hover:bg-muted/50 cursor-pointer transition-colors">
                <CardContent className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/10 rounded-lg text-primary">
                      <tip.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-medium">{tip.title}</h3>
                      <p className="text-xs text-muted-foreground">{tip.time}</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-muted-foreground" />
                </CardContent>
              </Card>
            ))}
          </div>
          <Link href="/education" className="block text-center text-primary text-sm font-medium hover:underline">
            Explore Education Center
          </Link>
        </section>
      </div>
    </div>
  );
}
